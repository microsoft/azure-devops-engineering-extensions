import { TimeFormatter } from "../../model/helpers/TimeFormatter";

describe("TimeFormatter", () => {
  test.each([null, undefined])("handles a missing duration", duration => {
    expect(TimeFormatter.FormatDurationStr(duration)).toBe("");
  });

  test("formats a provided duration", () => {
    expect(TimeFormatter.FormatDurationStr("01:02:03.456")).toBe("1h 2m 3s");
  });
});
