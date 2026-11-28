import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { ReferenceImage } from "./ReferenceImage";

vi.mock("../lib/paths", () => ({ resolvePublicPath: (path: string) => path }));

describe("reference selection", () => {
  it("renders four accessible choices in both languages, initially selecting view 1", () => {
    for (const language of ["de", "en"] as const) {
      const html = renderToStaticMarkup(<ReferenceImage path="/one.jpeg"
        paths={["/one.jpeg", "/two.jpeg", "/three.jpeg", "/four.jpeg"]} language={language} />);
      expect(html.match(/aria-pressed=/g)).toHaveLength(4);
      expect(html.match(/aria-pressed="true"/g)).toHaveLength(1);
      expect(html).toContain(`aria-pressed="true">${language === "de" ? "Ansicht" : "View"} 1`);
      expect(html).toContain(`${language === "de" ? "Ansicht" : "View"} 4`);
      expect(html).toContain('src="/one.jpeg"');
    }
  });

  it("omits selection for practice and single-image or empty lists", () => {
    for (const paths of [undefined, [], ["/practice.jpeg"]]) {
      const html = renderToStaticMarkup(<ReferenceImage path="/practice.jpeg" paths={paths} language="de" />);
      expect(html).not.toContain("aria-pressed");
      expect(html).toContain('src="/practice.jpeg"');
    }
  });
});
