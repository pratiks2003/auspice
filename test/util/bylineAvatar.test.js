/**
 * Tests for build avatar rendering in byline.
 * Covers the `build_avatar` field from the dataset JSON config.
 */
import { parseJsonMetaBlock } from "../../src/util/metadataJsonParsing";

describe("parseJsonMetaBlock: build_avatar", () => {
  const baseJson = {
    meta: {
      title: "Test",
      updated: "2024-01-01",
      colorings: [],
      panels: ["tree"],
    },
  };

  test("parses build_avatar string into metadata.buildAvatar", () => {
    const json = {
      ...baseJson,
      meta: {
        ...baseJson.meta,
        build_avatar: "https://example.com/avatar.png",
      },
    };
    const { metadata } = parseJsonMetaBlock(json);
    expect(metadata.buildAvatar).toBe("https://example.com/avatar.png");
  });

  test("omits buildAvatar when build_avatar is absent", () => {
    const { metadata } = parseJsonMetaBlock(baseJson);
    expect(metadata.buildAvatar).toBeUndefined();
  });

  test("omits buildAvatar when build_avatar is not a string", () => {
    const json = {
      ...baseJson,
      meta: {
        ...baseJson.meta,
        build_avatar: 42,
      },
    };
    const { metadata } = parseJsonMetaBlock(json);
    expect(metadata.buildAvatar).toBeUndefined();
  });
});
