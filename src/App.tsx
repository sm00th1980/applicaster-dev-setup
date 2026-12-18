import { useState, useCallback, useMemo } from "react";
import { z } from "zod";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import InputGroup from "react-bootstrap/InputGroup";
import OverlayTrigger from "react-bootstrap/OverlayTrigger";
import Tooltip from "react-bootstrap/Tooltip";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  platformTemplates,
  generateCommands,
  type Command,
  type PlatformId,
  type PlatformTemplate,
  type QuickBrickVersion,
} from "./templates";

const uuidSchema = z.string().uuid();

const appError = (value: string): string =>
  !value || uuidSchema.safeParse(value).success ? "" : "Invalid UUID format";

// ?id= pre-fills the field, so it is read on mount instead of in an effect
const urlAppId = (): string =>
  new URLSearchParams(window.location.search).get("id") ?? "";

const PLATFORM_ORDER: PlatformId[] = [
  "ios",
  "android",
  "tvos",
  "androidtv",
  "firetv",
  "samsung",
  "lg",
];

const PLATFORM_LABELS: Record<PlatformId, string> = {
  ios: "iOS",
  android: "Android",
  tvos: "tvOS",
  androidtv: "Android TV",
  firetv: "Fire TV",
  samsung: "Samsung(Tizen)",
  lg: "LG(webOS)",
};

const isLast = (index: number, length: number) => index + 1 >= length;

type CopyStatus = "idle" | "copied" | "failed";

function App() {
  const [appId, setAppId] = useState<string>(urlAppId);
  const [appIdError, setAppIdError] = useState<string>(() => appError(appId));

  const [selectedPlatform, setSelectedPlatform] = useState<PlatformId>(
    PLATFORM_ORDER[0],
  );

  const [selectedVersion, setSelectedVersion] =
    useState<QuickBrickVersion>("v17");
  const [copiedState, setCopiedState] = useState<{
    type: "line" | "group";
    platformId: string;
    groupIndex?: number;
    lineIndex?: number;
    failed: boolean;
  } | null>(null);

  // Generate commands for the selected platform and version
  const chosenTemplate = useMemo((): PlatformTemplate | null => {
    if (!appId || appIdError) return null;
    return generateCommands(
      platformTemplates[selectedPlatform][selectedVersion],
      appId,
    );
  }, [appId, appIdError, selectedPlatform, selectedVersion]);

  const handleAppIdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setAppId(value);
    setAppIdError(appError(value));
  };

  const copyToClipboard = useCallback(
    async (text: string): Promise<boolean> => {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (err) {
        console.error("Failed to copy:", err);
        return false;
      }
    },
    [],
  );

  const handleCopyLine = useCallback(
    async (
      platformId: string,
      cmd: string,
      lineIndex: number,
      groupIndex: number,
    ) => {
      const failed = !(await copyToClipboard(cmd));
      setCopiedState({
        type: "line",
        platformId,
        lineIndex,
        groupIndex,
        failed,
      });
      setTimeout(() => setCopiedState(null), 2000);
    },
    [copyToClipboard],
  );

  const handleCopyGroup = useCallback(
    async (platformId: string, commands: Command[], groupIndex: number) => {
      const combined = commands.map((command) => command.cmd).join(" && ");
      const failed = !(await copyToClipboard(combined));
      setCopiedState({ type: "group", platformId, groupIndex, failed });
      setTimeout(() => setCopiedState(null), 2000);
    },
    [copyToClipboard],
  );

  // which copy button, if any, is reporting the outcome of the last copy
  const copyStatus = (
    type: "line" | "group",
    platformId: string,
    groupIndex?: number,
    lineIndex?: number,
  ): CopyStatus => {
    if (
      !copiedState ||
      copiedState.type !== type ||
      copiedState.platformId !== platformId
    ) {
      return "idle";
    }

    const matches =
      type === "line"
        ? copiedState.groupIndex === groupIndex &&
          copiedState.lineIndex === lineIndex
        : copiedState.groupIndex === groupIndex;

    if (!matches) return "idle";
    return copiedState.failed ? "failed" : "copied";
  };

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <h1 className="text-center">Applicaster Dev Setup</h1>
          <p className="text-center text-muted">
            Generate terminal commands for setup QuickBrick projects
          </p>
        </Col>
      </Row>

      {/* Input Section */}
      <Row className="mb-4">
        <Col md={4}>
          <Form.Group>
            <Form.Label>APP_ID (UUID)</Form.Label>
            <Form.Control
              type="text"
              placeholder="dae0baf4-262d-41b0-9044-37de74982a6f"
              value={appId}
              onChange={handleAppIdChange}
              isInvalid={!!appIdError}
            />
            <Form.Control.Feedback type="invalid">
              {appIdError}
            </Form.Control.Feedback>
          </Form.Group>
        </Col>
        <Col md={4}>
          <Form.Group>
            <Form.Label>Platform</Form.Label>
            <Form.Select
              value={selectedPlatform}
              onChange={(e) => {
                setSelectedPlatform(e.target.value as PlatformId);
              }}
            >
              {PLATFORM_ORDER.map((platformId) => (
                <option value={platformId} key={platformId}>
                  {PLATFORM_LABELS[platformId]}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>
        <Col md={4}>
          <Form.Group>
            <Form.Label>QuickBrick Version</Form.Label>
            <Form.Select
              value={selectedVersion}
              onChange={(e) =>
                setSelectedVersion(e.target.value as QuickBrickVersion)
              }
            >
              <option value="v17" key="v17">
                v17 (current main branch)
              </option>
              <option value="v16.1" key="v16.1">
                v16.1
              </option>
              <option value="v16" key="v16">
                v16
              </option>
              <option value="v15" key="v15">
                v15.1 (based on v14)
              </option>
              <option value="v14" key="v14">
                v14
              </option>
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>

      {/* Generated Commands */}
      {chosenTemplate &&
        !appIdError &&
        chosenTemplate.groups.map((group, groupIndex) => {
          const groupStatus = copyStatus(
            "group",
            chosenTemplate.id,
            groupIndex,
          );
          return (
            <Row key={groupIndex}>
              <Col>
                <Card key={groupIndex} className="mb-4">
                  <Card.Header>
                    <Row>
                      <Col md={12} className="d-flex justify-content-between">
                        <div className="d-flex align-items-center">
                          <h6 className="mb-0">{group.name}</h6>
                        </div>

                        {groupStatus === "idle" ? (
                          <Button
                            variant="outline-secondary"
                            size="sm"
                            onClick={() =>
                              handleCopyGroup(
                                chosenTemplate.id,
                                group.commands,
                                groupIndex,
                              )
                            }
                          >
                            Copy as group
                          </Button>
                        ) : (
                          <Button
                            variant={
                              groupStatus === "copied"
                                ? "outline-secondary"
                                : "outline-danger"
                            }
                            size="sm"
                          >
                            {groupStatus === "copied"
                              ? "Copied as group!"
                              : "Copy failed!"}
                          </Button>
                        )}
                      </Col>
                    </Row>
                  </Card.Header>

                  <Card.Body>
                    <div key={groupIndex} className="">
                      {group.commands.map((entry, lineIndex) => {
                        const status = copyStatus(
                          "line",
                          chosenTemplate.id,
                          groupIndex,
                          lineIndex,
                        );
                        return (
                          <InputGroup
                            key={lineIndex}
                            className={
                              isLast(lineIndex, group.commands.length)
                                ? ""
                                : "mb-3"
                            }
                          >
                            <OverlayTrigger
                              placement="top-start"
                              overlay={
                                <Tooltip
                                  id={`${chosenTemplate.id}-${groupIndex}-${lineIndex}-tip`}
                                  className="command-tip"
                                >
                                  {entry.comment}
                                </Tooltip>
                              }
                            >
                              <Button
                                variant="outline-secondary"
                                size="sm"
                                aria-label={entry.comment}
                                style={{ cursor: "help" }}
                              >
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="16"
                                  height="16"
                                  fill="currentColor"
                                  viewBox="0 0 16 16"
                                  aria-hidden="true"
                                >
                                  <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16" />
                                  <path d="m8.93 6.588-2.29.287-.082.38.45.083c.294.07.352.176.288.469l-.738 3.468c-.194.897.105 1.319.808 1.319.545 0 1.178-.252 1.465-.598l.088-.416c-.2.176-.492.246-.686.246-.275 0-.375-.193-.304-.533zM9 4.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0" />
                                </svg>
                              </Button>
                            </OverlayTrigger>
                            <Form.Control readOnly value={entry.cmd} />
                            {status === "idle" ? (
                              <Button
                                variant="outline-success"
                                size="sm"
                                onClick={() =>
                                  handleCopyLine(
                                    chosenTemplate.id,
                                    entry.cmd,
                                    lineIndex,
                                    groupIndex,
                                  )
                                }
                              >
                                Copy
                              </Button>
                            ) : (
                              <Button
                                variant={
                                  status === "copied"
                                    ? "outline-success"
                                    : "outline-danger"
                                }
                                size="sm"
                              >
                                {status === "copied"
                                  ? "Copied!"
                                  : "Copy failed!"}
                              </Button>
                            )}
                          </InputGroup>
                        );
                      })}
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          );
        })}

      {/* Empty state when no APP_ID or invalid */}
      {(!appId || appIdError) && (
        <Row>
          <Col>
            <Card className="text-center py-5">
              <Card.Body>
                <h5 className="text-muted">
                  {appIdError
                    ? "Please enter a valid UUID"
                    : "Enter an APP_ID to generate commands"}
                </h5>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}
    </Container>
  );
}

export default App;
