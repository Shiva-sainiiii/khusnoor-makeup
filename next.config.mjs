const headers = [
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
];
export default {
  poweredByHeader: false,
  async headers() { return [{ source: "/:path*", headers }]; },
  async redirects() {
    return [{ source: "/:path*", has: [{ type: "host", value: "www.khusnoormakeup.in" }], destination: "https://khusnoormakeup.in/:path*", permanent: true }];
  },
};
