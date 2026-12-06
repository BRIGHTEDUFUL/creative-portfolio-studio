import { Download } from "@/components/portfolio-icons";
import { Button } from "@/components/ui/button";
import { ASSETS } from "@/data/portfolio";

export function ResumeButton() {
  return (
    <Button asChild variant="outline" className="h-11">
      <a href={ASSETS.resumePdf} download="Bright-Eduful-CV.pdf">
        <Download weight="duotone" aria-hidden="true" /> Download CV
      </a>
    </Button>
  );
}