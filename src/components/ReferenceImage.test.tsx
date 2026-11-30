import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { ReferenceImage } from "./ReferenceImage";

vi.mock("../lib/paths", () => ({ resolvePublicPath: (path: string) => path }));

describe("reference selection", () => {
  it("renders accessible previous/next controls and the initial view count in both languages", () => {
    for (const language of ["de", "en"] as const) {
      const html = renderToStaticMarkup(<ReferenceImage path="/one.jpeg"
        paths={["/one.jpeg", "/two.jpeg", "/three.jpeg", "/four.jpeg"]} language={language} />);
      expect(html).toContain(`aria-label="${language === "de" ? "Vorherige Ansicht" : "Previous view"}"`);
      expect(html).toContain(`aria-label="${language === "de" ? "Nächste Ansicht" : "Next view"}"`);
      expect(html).toContain(`${language === "de" ? "Ansicht" : "View"} 1 / 4`);
      expect(html).toContain('aria-live="polite"');
      expect(html).toContain('src="/one.jpeg"');
    }
  });

  it("omits selection for practice and single-image or empty lists", () => {
    for (const paths of [undefined, [], ["/practice.jpeg"]]) {
      const html = renderToStaticMarkup(<ReferenceImage path="/practice.jpeg" paths={paths} language="de" />);
      expect(html).not.toContain("reference-options");
      expect(html).toContain('src="/practice.jpeg"');
    }
  });
});
