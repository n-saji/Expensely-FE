export function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const code = params.get("code");
  const state = params.get("state");

  if (!code || !state || !/^[a-fA-F0-9]{32,128}$/.test(state)) {
    return new Response("Invalid mobile sign-in callback.", { status: 400 });
  }

  const callback = new URL("expensely://oauth/callback");
  callback.searchParams.set("code", code);
  callback.searchParams.set("state", state);
  return new Response(null, {
    status: 302,
    headers: {
      Location: callback.toString(),
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
    },
  });
}
