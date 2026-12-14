import { describe, expect, test } from "vitest";
import { getAPIKey } from "../api/auth.js";

describe("getAPIKey", () => {
  test("returns null when the authorization header is missing", () => {
    expect(getAPIKey({})).toBeNull();
  });

  test("returns null when the authorization header is empty", () => {
    expect(getAPIKey({ authorization: "" })).toBeNull();
  });

  test("returns null when the authorization scheme is not ApiKey", () => {
    expect(getAPIKey({ authorization: "Bearer abc123" })).toBeNull();
  });

  test("returns null when the ApiKey scheme has no key", () => {
    expect(getAPIKey({ authorization: "ApiKey" })).toBeNull();
  });

  test("returns the key from a valid ApiKey authorization header", () => {
    expect(getAPIKey({ authorization: "ApiKey abc123" })).toBe("abc123");
  });

  test("returns null when the ApiKey scheme has the wrong casing", () => {
    expect(getAPIKey({ authorization: "apikey abc123" })).toBeNull();
  });
});
