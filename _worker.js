export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const backend = "http://127.0.0.1:3000"; // DecoTV 的本地地址

    const targetUrl = new URL(url.pathname + url.search, backend);

    return fetch(targetUrl, {
      method: request.method,
      headers: request.headers,
      body: request.body,
      redirect: "follow",
    });
  },
};
