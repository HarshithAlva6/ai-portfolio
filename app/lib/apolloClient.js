

import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";

const client = new ApolloClient({
  link: new HttpLink({
    uri: "/api/leetcode-calendar", // Proxy through Next.js API route
    fetch: async (uri, options) => {
      // Apollo expects a POST with { query, variables }
      return fetch(uri, {
        ...options,
        headers: {
          ...options.headers,
          "Content-Type": "application/json"
        }
      });
    }
  }),
  cache: new InMemoryCache(),
});

export default client;
