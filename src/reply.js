// Current Claude models can start a response with "thinking" blocks, so the
// reply isn't always content[0]. Collect the text blocks by type instead.
export const replyText = (data) =>
  (data?.content || []).filter((b) => b.type === "text").map((b) => b.text).join("");
