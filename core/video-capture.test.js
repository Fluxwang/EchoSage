import test from "node:test";
import assert from "node:assert/strict";
import { videoCaptureHint } from "./video-capture.js";

test("页内启动缺少 activeTab 时引导用户调用扩展", () => {
  const hint = videoCaptureHint(
    "Extension has not been invoked for the current page (see activeTab permission). Chrome pages cannot be captured",
  );
  assert.match(hint, /工具栏的 EchoSage 图标/);
  assert.match(hint, /视频字幕/);
});

test("捕获冲突时提示停止已有转写和刷新页面", () => {
  const hint = videoCaptureHint("Cannot capture a tab with an active stream.");
  assert.match(hint, /停止已有转写.*刷新页面/);
});

test("其他错误保留原始信息", () => {
  assert.equal(videoCaptureHint("AbortError: Invalid state"), null);
});
