const $APP_VERSION = "DEVELOPMENT";
// the version will be replaced during build from the dockerfile

export const appInfo = {
  version: $APP_VERSION,
  name: "Donauwelle Example",
  authors: [
    {
      name: "Robin",
      email: "robin.naumann@proton.me",
    },
  ],
  repository: "https://github.com/RobinNaumann/donau",
  legal: {
    imprint: "https://example.com",
  },
};
