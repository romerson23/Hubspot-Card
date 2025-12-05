// This serverless function will trigger a redirect to Respond.io
exports.main = async (context, sendResponse) => {
  sendResponse({
    statusCode: 302,
    headers: {
      Location: "https://app.respond.io/inbox"
    }
  });
};
