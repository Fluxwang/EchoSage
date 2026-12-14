// 页内按钮不能授予 activeTab，用户需要在当前标签页调用扩展。
export function videoCaptureHint(message) {
  if (message.includes("Extension has not been invoked for the current page")) {
    return "Chrome 需要你先在当前标签页点击工具栏的 EchoSage 图标，再开始流式转写。也可以直接从扩展弹窗的「视频字幕」中开始。";
  }
  if (message.includes("Cannot capture a tab with an active stream")) {
    return "该标签页已被捕获，请先停止已有转写。若仍失败，请刷新页面后重试。";
  }
  return null;
}
