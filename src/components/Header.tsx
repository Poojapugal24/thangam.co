import { Phone, Mail } from "lucide-react";
import criPumps from "@/assets/cri-pumps.png";
import thangamLogo from "@/assets/thangam-logo.png";

const Header = () => {
  return (
    <header className="bg-primary text-primary-foreground py-4 sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-3 items-center gap-4">
          {/* Left: CRI Pumps Logo */}
          <div className="flex items-center gap-3">
            <div className="flex flex-col items-center">
              <img src={criPumps} alt="CRI Pumps" className="h-16 w-16 object-contain bg-white/90 rounded-lg p-1" />
              <span className="text-base mt-1 font-semibold">CRI Pumps</span>
             <p className="text-base mt1 text-primary-foreground/80 italic">Pumping trust.....worldwide</p>
            </div>
          </div>

       {/* Center: Logo and THANGAM & CO in Tamil */}
<div className="text-center flex flex-col items-center">
  <img src={thangamLogo} alt="Thangam & Co Logo" className="h-20 w-20 object-contain mb-1" />
  <h1 className="text-5xl md:text-5xl font-bold tracking-tight">தங்கம் & கோ</h1>
  <p className="text-sm text-primary-foreground/90 mt-1">E.B & எலக்ட்ரிகல் காண்டிராக்டர்</p>
</div>

          {/* Right: Contact Info */}
          <div className="hidden md:flex flex-col items-end gap-2 text-sm">
            <a href="tel:9443276299" className="flex items-center gap-2 hover:text-primary-foreground/80 transition">
              <Phone className="h-4 w-4" />
              <span>94432 76299 / 99426 76299</span>
            </a>
            <a href="mailto:thangamco19@gmail.com" className="flex items-center gap-2 hover:text-primary-foreground/80 transition">
              <Mail className="h-4 w-4" />
              <span>thangamco19@gmail.com</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
