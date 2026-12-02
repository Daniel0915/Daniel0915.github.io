import captured from "./recordings.json";

export interface SourceItem {
  corpName: string | null;
  reportNm: string;
  rceptNo: string | null;
  sectionTitle: string | null;
  docType: string | null;
}

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

export type ChatProvider = "local" | "deepseek" | "claude";

export interface FlowEvent {
  seq: number;
  id: number;
  t_ms: number;
  phase: "start" | "end" | "error";
  step: string;
  node: string;
  from: string | null;
  title: string;
  detail: Record<string, string>;
  tool: string | null;
}

interface ChatResponse {
  answer: string;
  sources: SourceItem[];
}

interface ChatRequestBody {
  question: string;
  corpCode: string;
  history: ChatTurn[];
  topK: number;
  provider: ChatProvider;
  agent: boolean;
}

export interface Recording {
  id: string;
  label: string;
  question: string;
  corpCode: string;
  company: string;
  capturedAt: string;
  events: ({ kind: "flow"; data: FlowEvent } | { kind: "answer"; data: ChatResponse })[];
  evaluation?: {
    id: string;
    expectedAnswer: string;
    mustInclude: string[];
    factRecall: number;
    expectedTools: string[];
    toolSelection: number;
  };
}

export const recordings = captured as unknown as Recording[];

function wait(ms: number) {
  return new Promise<void>((resolve) => window.setTimeout(resolve, ms));
}

export async function streamChat(
  request: ChatRequestBody,
  onFlow: (event: FlowEvent) => void,
): Promise<ChatResponse> {
  const recording = recordings.find((item) =>
    item.question === request.question && item.corpCode === request.corpCode,
  );
  if (!recording) throw new Error("질문 목록에서 실행 기록을 선택해 주세요.");

  // Compress empty gaps for the replay and keep the recorded timestamps in the flow graph.
  let previousTime = 0;
  for (const event of recording.events) {
    if (event.kind === "answer") return event.data;
    const eventTime = event.data.t_ms;
    await wait(Math.max(16, Math.min(550, (eventTime - previousTime) / 6)));
    previousTime = eventTime;
    onFlow(event.data);
  }
  throw new Error("실행 기록에서 답변을 찾지 못했습니다.");
}
