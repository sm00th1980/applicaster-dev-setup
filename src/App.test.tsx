import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import App from "./App";
import {
  generateCommands,
  platformTemplates,
  type PlatformTemplate,
} from "./templates";

const APP_ID = "dae0baf4-262d-41b0-9044-37de74982a6f";

const writeText = vi.fn();
const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});

const appIdInput = () =>
  screen.getByPlaceholderText("dae0baf4-262d-41b0-9044-37de74982a6f");

const commandInputs = () =>
  Array.from(document.querySelectorAll<HTMLInputElement>("input[readonly]"));

const infoButtonLabels = () =>
  Array.from(document.querySelectorAll("button[aria-label]")).map((button) =>
    button.getAttribute("aria-label"),
  );

const groupButtons = () =>
  screen.getAllByRole("button", { name: "Copy as group" });

function expectRendered(template: PlatformTemplate) {
  const generated = generateCommands(template, APP_ID);
  const commands = generated.groups.flatMap((group) => group.commands);
  expect(commandInputs().map((input) => input.value)).toEqual(
    commands.map((command) => command.cmd),
  );
  // the comment of each command is what its info button announces
  expect(infoButtonLabels()).toEqual(
    commands.map((command) => command.comment),
  );
}

beforeEach(() => {
  writeText.mockReset();
  Object.defineProperty(window.navigator, "clipboard", {
    configurable: true,
    value: { writeText },
  });
  window.history.replaceState(null, "", "/");
});

afterEach(() => {
  cleanup();
  consoleError.mockClear();
  vi.useRealTimers();
});

describe("App", () => {
  it("asks for an APP_ID before showing anything", () => {
    render(<App />);
    expect(
      screen.getByText("Enter an APP_ID to generate commands"),
    ).toBeTruthy();
    expect(commandInputs()).toEqual([]);
  });

  it("rejects an APP_ID that is not a UUID", () => {
    render(<App />);
    fireEvent.change(appIdInput(), { target: { value: "not-a-uuid" } });
    expect(screen.getByText("Invalid UUID format")).toBeTruthy();
    expect(commandInputs()).toEqual([]);
  });

  it("drops the error once the APP_ID field is emptied", () => {
    render(<App />);
    fireEvent.change(appIdInput(), { target: { value: "not-a-uuid" } });
    expect(screen.getByText("Invalid UUID format")).toBeTruthy();

    fireEvent.change(appIdInput(), { target: { value: "" } });

    expect(screen.queryByText("Invalid UUID format")).toBeNull();
    expect(
      screen.getByText("Enter an APP_ID to generate commands"),
    ).toBeTruthy();
  });

  it("renders the selected template with the APP_ID substituted", () => {
    render(<App />);
    fireEvent.change(appIdInput(), { target: { value: APP_ID } });
    // defaults: iOS + v17
    expectRendered(platformTemplates.ios.v17);
  });

  it("switches commands and comments when the QuickBrick version changes", () => {
    render(<App />);
    fireEvent.change(appIdInput(), { target: { value: APP_ID } });
    const [, versionSelect] = screen.getAllByRole("combobox");
    fireEvent.change(versionSelect, { target: { value: "v16" } });
    expectRendered(platformTemplates.ios.v16);
  });

  it("switches commands and comments when the platform changes", () => {
    render(<App />);
    fireEvent.change(appIdInput(), { target: { value: APP_ID } });
    const [platformSelect] = screen.getAllByRole("combobox");
    fireEvent.change(platformSelect, { target: { value: "samsung" } });
    expectRendered(platformTemplates.samsung.v17);
  });

  it("copies a single command without its comment", async () => {
    render(<App />);
    fireEvent.change(appIdInput(), { target: { value: APP_ID } });
    const input = commandInputs().find(
      (candidate) => candidate.value === "nvm use 24",
    );
    const row = input?.closest(".input-group");
    if (!(row instanceof HTMLElement)) {
      throw new Error("no row for 'nvm use 24'");
    }

    fireEvent.click(within(row).getByRole("button", { name: "Copy" }));

    await waitFor(() => expect(writeText).toHaveBeenCalledWith("nvm use 24"));
    expect(writeText.mock.calls).toEqual([["nvm use 24"]]);
    expect(await screen.findByRole("button", { name: "Copied!" })).toBeTruthy();
  });

  it("refuses to claim success when the clipboard rejects a command", async () => {
    writeText.mockRejectedValue(new Error("clipboard unavailable"));
    render(<App />);
    fireEvent.change(appIdInput(), { target: { value: APP_ID } });
    const input = commandInputs().find(
      (candidate) => candidate.value === "yarn start",
    );
    const row = input?.closest(".input-group");
    if (!(row instanceof HTMLElement))
      throw new Error("no row for 'yarn start'");

    fireEvent.click(within(row).getByRole("button", { name: "Copy" }));

    expect(
      await screen.findByRole("button", { name: "Copy failed!" }),
    ).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Copied!" })).toBeNull();
    expect(consoleError).toHaveBeenCalledWith(
      "Failed to copy:",
      expect.any(Error),
    );
  });

  it("refuses to claim success when the clipboard rejects a group", async () => {
    writeText.mockRejectedValue(new Error("clipboard unavailable"));
    render(<App />);
    fireEvent.change(appIdInput(), { target: { value: APP_ID } });

    fireEvent.click(groupButtons()[0]);

    expect(
      await screen.findByRole("button", { name: "Copy failed!" }),
    ).toBeTruthy();
    expect(
      screen.queryByRole("button", { name: "Copied as group!" }),
    ).toBeNull();
  });

  it("copies a whole group as one && chain of commands", async () => {
    render(<App />);
    fireEvent.change(appIdInput(), { target: { value: APP_ID } });
    const firstGroup = generateCommands(platformTemplates.ios.v17, APP_ID)
      .groups[0];
    const expected = firstGroup.commands
      .map((command) => command.cmd)
      .join(" && ");

    fireEvent.click(groupButtons()[0]);

    await waitFor(() => expect(writeText).toHaveBeenCalledWith(expected));
    expect(
      await screen.findByRole("button", { name: "Copied as group!" }),
    ).toBeTruthy();
  });

  it("reverts the copy badge after two seconds", async () => {
    vi.useFakeTimers();
    render(<App />);
    fireEvent.change(appIdInput(), { target: { value: APP_ID } });
    const button = groupButtons()[0];

    fireEvent.click(button);
    await act(async () => {
      await Promise.resolve();
    });
    expect(button.textContent?.trim()).toBe("Copied as group!");

    await act(async () => {
      await vi.advanceTimersByTimeAsync(2000);
    });
    expect(button.textContent?.trim()).toBe("Copy as group");
  });

  it("prefills the APP_ID from the ?id= url parameter", async () => {
    window.history.replaceState(null, "", `/?id=${APP_ID}`);
    render(<App />);
    // one "Copy as group" per group, without typing anything
    await screen.findAllByRole("button", { name: "Copy as group" });
    expectRendered(platformTemplates.ios.v17);
  });

  it("reports an invalid APP_ID taken from the url", () => {
    window.history.replaceState(null, "", "/?id=not-a-uuid");
    render(<App />);
    expect(screen.getByText("Invalid UUID format")).toBeTruthy();
    expect(commandInputs()).toEqual([]);
  });
});
