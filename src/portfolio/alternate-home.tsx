// Adapted from the Figma Sites archive (141:231).
import { useActiveBreakpoint } from "./breakpoint";
const imgMWhisper = "/assets/072d487a3a4c14c0199909a025ddaed6cd3fc7f4.png";
const imgImage79 = "/assets/7ad2fe52ed6f2584db18e8f755dc3353d7cd95f7.png";
const imgMacMonitorAngle22 = "/assets/41709fb59ccab896e5c9e0491f442513063705a3.png";
const imgRectangle125 = "/assets/88df6e1ac3c9e64986a32a27b033b82e4cf29d3f.png";

type CaseCardProps = {
  className?: string;
  property1?: "Default" | "Variant2";
};

function CaseCard({ className, property1 = "Default" }: CaseCardProps) {
  const isVariant2 = property1 === "Variant2";
  return (
    <a href="/case-3" className={className || "drop-shadow-[0px_4px_4px_#00000026] h-[364px] relative rounded-[8px] w-[392px]"} style={isVariant2 ? { backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 392 364' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(18.654 15.073 -12.019 33.293 159.7 110.58)'><stop stop-color='rgba(253,253,253,1)' offset='0'/><stop stop-color='rgba(217,214,253,1)' offset='0.25'/><stop stop-color='rgba(180,175,252,1)' offset='0.5'/><stop stop-color='rgba(143,135,252,1)' offset='0.75'/><stop stop-color='rgba(106,96,251,1)' offset='1'/></radialGradient></defs></svg>\")" } : { backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 392 364' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(18.654 15.073 -12.019 33.293 159.7 110.58)'><stop stop-color='rgba(253,253,253,1)' offset='0'/><stop stop-color='rgba(206,204,243,1)' offset='0.5'/><stop stop-color='rgba(159,154,233,1)' offset='1'/></radialGradient></defs></svg>\")" }} data-node-id={isVariant2 ? "146:6987" : "146:6985"}>
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center justify-center p-[32px] relative size-full">
          <div className="h-[186px] relative shrink-0 w-[225px]" data-name="M-Whisper" data-node-id={isVariant2 ? "146:6988" : "146:6952"}>
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgMWhisper} />
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] h-[57px] items-start leading-[normal] relative shrink-0 text-black text-center w-[258px]" data-node-id={isVariant2 ? "146:6989" : "146:6953"}>
            <p className="font-['Montserrat:Bold',sans-serif] font-bold relative shrink-0 text-[24px] w-full" data-node-id={isVariant2 ? "146:6990" : "146:6954"}>
              Real Estate Platform
            </p>
            <p className="font-['Montserrat:Regular',sans-serif] font-normal relative shrink-0 text-[16px] w-full" data-node-id={isVariant2 ? "146:6991" : "146:6955"}>
              Whisper Real Estate
            </p>
          </div>
        </div>
      </div>
    </a>
  );
}

type CaseCard1Props = {
  className?: string;
  property1?: "Default" | "Variant2";
};

function CaseCard1({ className, property1 = "Default" }: CaseCard1Props) {
  const isVariant2 = property1 === "Variant2";
  return (
    <a href="/case-2" className={className || "drop-shadow-[0px_4px_4px_#00000026] h-[364px] relative rounded-[8px] w-[392px]"} style={isVariant2 ? { backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 392 364' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(14.87 20.244 -12.133 19.949 187.86 115.19)'><stop stop-color='rgba(253,253,253,1)' offset='0'/><stop stop-color='rgba(214,232,252,1)' offset='0.25'/><stop stop-color='rgba(174,210,251,1)' offset='0.5'/><stop stop-color='rgba(135,189,250,1)' offset='0.75'/><stop stop-color='rgba(95,167,249,1)' offset='1'/></radialGradient></defs></svg>\")" } : { backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 392 364' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(14.87 20.244 -12.133 19.949 187.86 115.19)'><stop stop-color='rgba(253,253,253,1)' offset='0'/><stop stop-color='rgba(213,232,254,1)' offset='0.5'/><stop stop-color='rgba(172,211,255,1)' offset='1'/></radialGradient></defs></svg>\")" }} data-node-id={isVariant2 ? "146:6995" : "146:6993"}>
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-center justify-center p-[32px] relative size-full">
          <div className="h-[200px] relative shrink-0 w-[288px]" data-name="image 79" data-node-id={isVariant2 ? "146:6996" : "146:6969"}>
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[115.76%] left-[-9.18%] max-w-none top-[-0.27%] w-[127.03%]" src={imgImage79} />
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] h-[57px] items-start leading-[normal] relative shrink-0 text-black text-center w-[203px]" data-node-id={isVariant2 ? "146:6997" : "146:6970"}>
            <p className="font-['Montserrat:Bold',sans-serif] font-bold relative shrink-0 text-[24px] w-full" data-node-id={isVariant2 ? "146:6998" : "146:6971"}>
              Investment Tool
            </p>
            <p className="font-['Montserrat:Regular',sans-serif] font-normal relative shrink-0 text-[16px] w-full" data-node-id={isVariant2 ? "146:6999" : "146:6972"}>
              Russel Investments
            </p>
          </div>
        </div>
      </div>
    </a>
  );
}

type ColumnProps = {
  className?: string;
  property1?: "Default" | "Variant2";
};

function Column({ className, property1 = "Default" }: ColumnProps) {
  const isVariant2 = property1 === "Variant2";
  return (
    <a href="/case-1" className={className || `h-[752px] relative rounded-[8px] w-[372.5px] ${isVariant2 ? "shadow-[0px_4px_8px_0px_#00000026]" : "drop-shadow-[0px_4px_4px_#00000026]"}`} style={isVariant2 ? { backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 372.5 752' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='0.8999999761581421'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(21.566 38.121 -18.729 20.853 104.17 275)'><stop stop-color='rgba(253,253,253,1)' offset='0'/><stop stop-color='rgba(213,225,254,1)' offset='0.25'/><stop stop-color='rgba(173,196,254,1)' offset='0.5'/><stop stop-color='rgba(133,167,255,1)' offset='0.75'/><stop stop-color='rgba(92,138,255,1)' offset='1'/></radialGradient></defs></svg>\")" } : { backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 372.5 752' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(12.542 44.833 -24.64 16.747 194.4 207.88)'><stop stop-color='rgba(253,253,253,1)' offset='0'/><stop stop-color='rgba(202,215,250,1)' offset='0.5'/><stop stop-color='rgba(150,177,246,1)' offset='1'/></radialGradient></defs></svg>\")" }} data-node-id={isVariant2 ? "141:669" : "141:667"}>
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-center justify-center p-[32px] relative size-full">
          <div className="h-[299px] relative shrink-0 w-[316px]" data-name="Mac monitor angle (2) 2" data-node-id={isVariant2 ? "141:670" : "141:651"}>
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt={isVariant2 ? "" : "Device Mockup"} className="absolute h-[117.7%] left-[-19.23%] max-w-none top-[-9.5%] w-[139.83%]" src={imgMacMonitorAngle22} />
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] h-[57px] items-start leading-[normal] relative shrink-0 text-black text-center w-[219px]" data-node-id={isVariant2 ? "141:671" : "141:652"}>
            <p className="font-['Montserrat:Bold',sans-serif] font-bold relative shrink-0 text-[24px] w-full" data-node-id={isVariant2 ? "141:672" : "141:653"}>
              Data Catalog
            </p>
            <p className="font-['Montserrat:Regular',sans-serif] font-normal relative shrink-0 text-[16px] w-full" data-node-id={isVariant2 ? "141:673" : "141:654"}>
              Optum | United Healthcare
            </p>
          </div>
        </div>
      </div>
    </a>
  );
}

type LinkedInProps = {
  className?: string;
  property1?: "Default" | "Variant2";
};

function LinkedIn({ className, property1 = "Default" }: LinkedInProps) {
  const isVariant2 = property1 === "Variant2";
  return (
    <a href="https://www.linkedin.com/in/korendovych/" className={className || "h-[21px] relative w-[71px]"} data-node-id={isVariant2 ? "146:7062" : "146:7060"}>
      <p className={`[word-break:break-word] absolute leading-[1.3] text-[16px] text-black whitespace-nowrap ${isVariant2 ? 'font-["Montserrat:Bold",sans-serif] font-bold inset-[0_-4.23%_0_0]' : 'font-["Montserrat:Medium",sans-serif] font-medium inset-0'}`} data-node-id={isVariant2 ? "146:7063" : "146:7055"}>
        LinkedIn
      </p>
    </a>
  );
}

function Frame19387Mobile() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[140px]" data-node-id="141:564">
      <div className="relative rounded-[70px] shrink-0 size-[120px]" data-node-id="141:565">
        <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[70px]">
          <div className="absolute bg-white inset-0 rounded-[70px]" />
          <img alt="" className="absolute max-w-none object-cover rounded-[70px] size-full" src={imgRectangle125} />
        </div>
      </div>
    </div>
  );
}

function Frame19411Mobile() {
  return (
    <div className="content-stretch flex gap-[8px] items-center pt-[24px] relative shrink-0" data-node-id="146:7052">
      <LinkedIn className="block cursor-pointer h-[21px] relative shrink-0 w-[71px]" />
      <div className="flex h-[14px] items-center justify-center relative shrink-0 w-0" data-node-id="146:7150">
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[14px]">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 14 1" width="14">
                <line id="Line 1" stroke="black" x2="14" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <a className="block cursor-pointer h-[21px] relative shrink-0 w-[71px]" href="https://docs.google.com/document/d/1-ZFUAtMA6MbT8QOgNmAQiJ_vPgP6mVp4craZIbucfi8/edit?usp=sharing" target="_self" data-name="LinkedIn" data-node-id="146:7078">
        <p className="[word-break:break-word] absolute font-['Montserrat:Medium',sans-serif] font-medium inset-[0_5.63%_0_0] leading-[1.3] text-[16px] text-black text-left whitespace-nowrap" data-node-id="I146:7078;146:7055">
          Resume
        </p>
      </a>
    </div>
  );
}

function Frame19388Mobile() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[377px] relative shrink-0 w-full" data-node-id="141:566">
      <p className="[word-break:break-word] font-['Montserrat:SemiBold',sans-serif] font-semibold leading-[normal] min-w-full relative shrink-0 text-[24px] text-black w-[min-content]" data-node-id="141:567">
        Dmytro Korendovych
      </p>
      <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.3] min-w-full relative shrink-0 text-[#4f4f4f] text-[18px] w-[min-content]" data-node-id="141:568">
        I am pragmatic UX, UI, Product Designer currently based in San Diego, CA.
      </p>
      <Frame19411Mobile />
    </div>
  );
}

function Frame19386Mobile() {
  return <div className="h-[12px] max-w-[247px] relative shrink-0 w-[247px]" data-node-id="141:570" />;
}

function Column1Mobile() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start justify-center relative shrink-0 w-full" data-name="Column-1" data-node-id="141:563">
      <Frame19387Mobile />
      <Frame19388Mobile />
      <Frame19386Mobile />
    </div>
  );
}

function Column3Mobile() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start justify-center min-h-px relative w-full" data-name="Column-3" data-node-id="141:576">
      <CaseCard1 className="cursor-pointer drop-shadow-[0px_4px_4px_#00000026] flex-[1_0_0] min-h-px relative rounded-[8px] w-full" />
      <CaseCard className="cursor-pointer drop-shadow-[0px_4px_4px_#00000026] flex-[1_0_0] min-h-px relative rounded-[8px] w-full" />
    </div>
  );
}

function Frame19378Mobile() {
  return (
    <div className="h-[1741px] relative shrink-0 w-full" data-node-id="141:562">
      <div className="content-stretch flex flex-col gap-[24px] items-start px-[16px] relative size-full">
        <Column1Mobile />
        <Column className="cursor-pointer drop-shadow-[0px_4px_4px_#00000026] h-[478px] relative rounded-[8px] shrink-0 w-full" />
        <Column3Mobile />
      </div>
    </div>
  );
}

function MobileMobile() {
  return (
    <div className="bg-[#f3f3f3] content-stretch flex flex-col items-start py-[24px] relative size-full" data-breakpoint="true" data-breakpoint-id="node-141_561" data-height="1807" data-name="Mobile" data-node-id="141:561" data-width="375">
      <Frame19378Mobile />
    </div>
  );
}

function Frame19387Tablet() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[140px]" data-node-id="224:2926">
      <div className="relative rounded-[70px] shrink-0 size-[120px]" data-node-id="224:2927">
        <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[70px]">
          <div className="absolute bg-white inset-0 rounded-[70px]" />
          <img alt="" className="absolute max-w-none object-cover rounded-[70px] size-full" src={imgRectangle125} />
        </div>
      </div>
    </div>
  );
}

function Frame19411Tablet() {
  return (
    <div className="content-stretch flex gap-[8px] items-center pt-[24px] relative shrink-0" data-node-id="224:2931">
      <LinkedIn className="block cursor-pointer h-[21px] relative shrink-0 w-[71px]" />
      <div className="flex h-[14px] items-center justify-center relative shrink-0 w-0" data-node-id="224:2933">
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[14px]">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 14 1" width="14">
                <line id="Line 1" stroke="black" x2="14" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <a className="block cursor-pointer h-[21px] relative shrink-0 w-[71px]" href="https://docs.google.com/document/d/1-ZFUAtMA6MbT8QOgNmAQiJ_vPgP6mVp4craZIbucfi8/edit?usp=sharing" target="_self" data-name="LinkedIn" data-node-id="224:2934">
        <p className="[word-break:break-word] absolute font-['Montserrat:Medium',sans-serif] font-medium inset-[0_5.63%_0_0] leading-[1.3] text-[16px] text-black text-left whitespace-nowrap" data-node-id="I224:2934;146:7055">
          Resume
        </p>
      </a>
    </div>
  );
}

function Frame19388Tablet() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[377px] relative shrink-0 w-full" data-node-id="224:2928">
      <p className="[word-break:break-word] font-['Montserrat:SemiBold',sans-serif] font-semibold leading-[normal] min-w-full relative shrink-0 text-[24px] text-black w-[min-content]" data-node-id="224:2929">
        Dmytro Korendovych
      </p>
      <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.3] min-w-full relative shrink-0 text-[#4f4f4f] text-[18px] w-[min-content]" data-node-id="224:2930">
        I am pragmatic UX, UI, Product Designer currently based in San Diego, CA.
      </p>
      <Frame19411Tablet />
    </div>
  );
}

function Frame19386Tablet() {
  return <div className="h-[12px] max-w-[247px] relative shrink-0 w-[247px]" data-node-id="224:2935" />;
}

function Column1Tablet() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start justify-center relative shrink-0 w-full" data-name="Column-1" data-node-id="224:2925">
      <Frame19387Tablet />
      <Frame19388Tablet />
      <Frame19386Tablet />
    </div>
  );
}

function Column3Tablet() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start justify-center min-h-px relative w-full" data-name="Column-3" data-node-id="224:2937">
      <CaseCard1 className="cursor-pointer drop-shadow-[0px_4px_4px_#00000026] flex-[1_0_0] min-h-px relative rounded-[8px] w-full" />
      <CaseCard className="cursor-pointer drop-shadow-[0px_4px_4px_#00000026] flex-[1_0_0] min-h-px relative rounded-[8px] w-full" />
    </div>
  );
}

function Frame19378Tablet() {
  return (
    <div className="h-[1741px] relative shrink-0 w-full" data-node-id="224:2924">
      <div className="content-stretch flex flex-col gap-[24px] items-start px-[16px] relative size-full">
        <Column1Tablet />
        <Column className="cursor-pointer drop-shadow-[0px_4px_4px_#00000026] h-[478px] relative rounded-[8px] shrink-0 w-full" />
        <Column3Tablet />
      </div>
    </div>
  );
}

function TabletTablet() {
  return (
    <div className="bg-[#f3f3f3] content-stretch flex flex-col items-start py-[24px] relative size-full" data-breakpoint="true" data-breakpoint-id="node-224_2923" data-height="1807" data-name="Tablet" data-node-id="224:2923" data-width="800">
      <Frame19378Tablet />
    </div>
  );
}

function Frame19387Desktop() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[140px]" data-node-id="141:263">
      <div className="relative rounded-[70px] shrink-0 size-[120px]" data-node-id="141:264">
        <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[70px]">
          <div className="absolute bg-white inset-0 rounded-[70px]" />
          <img alt="" className="absolute max-w-none object-cover rounded-[70px] size-full" src={imgRectangle125} />
        </div>
      </div>
    </div>
  );
}

function Frame19411Desktop() {
  return (
    <div className="content-stretch flex gap-[8px] items-center pt-[24px] relative shrink-0" data-node-id="146:7053">
      <LinkedIn className="block cursor-pointer h-[21px] relative shrink-0 w-[71px]" />
      <div className="flex h-[14px] items-center justify-center relative shrink-0 w-0" data-node-id="146:7149">
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[14px]">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 14 1" width="14">
                <line id="Line 1" stroke="black" x2="14" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <a className="block cursor-pointer h-[21px] relative shrink-0 w-[71px]" href="https://docs.google.com/document/d/1-ZFUAtMA6MbT8QOgNmAQiJ_vPgP6mVp4craZIbucfi8/edit?usp=sharing" target="_self" data-name="LinkedIn" data-node-id="146:7074">
        <p className="[word-break:break-word] absolute font-['Montserrat:Medium',sans-serif] font-medium inset-[0_5.63%_0_0] leading-[1.3] text-[16px] text-black text-left whitespace-nowrap" data-node-id="I146:7074;146:7055">
          Resume
        </p>
      </a>
    </div>
  );
}

function Frame19388Desktop() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start max-w-[377px] relative shrink-0 w-full" data-node-id="141:265">
      <p className="[word-break:break-word] font-['Montserrat:SemiBold',sans-serif] font-semibold leading-[normal] min-w-full relative shrink-0 text-[24px] text-black w-[min-content]" data-node-id="141:266">
        Dmytro Korendovych
      </p>
      <p className="[word-break:break-word] font-['Montserrat:Regular',sans-serif] font-normal leading-[1.3] min-w-full relative shrink-0 text-[#4f4f4f] text-[18px] w-[min-content]" data-node-id="141:267">
        I am pragmatic UX, UI, Product Designer currently based in San Diego, CA.
      </p>
      <Frame19411Desktop />
    </div>
  );
}

function Frame19386Desktop() {
  return <div className="h-[21px] relative shrink-0 w-[421.557px]" data-node-id="141:269" />;
}

function Column1Desktop() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Column-1" data-node-id="141:262">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-start justify-center px-[32px] relative size-full">
          <Frame19387Desktop />
          <Frame19388Desktop />
          <Frame19386Desktop />
        </div>
      </div>
    </div>
  );
}

function Column3Desktop() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] h-full items-start justify-center min-w-px relative" data-name="Column-3" data-node-id="141:275">
      <CaseCard1 className="cursor-pointer drop-shadow-[0px_4px_4px_#00000026] flex-[1_0_0] min-h-px relative rounded-[8px] w-full" />
      <CaseCard className="cursor-pointer drop-shadow-[0px_4px_4px_#00000026] flex-[1_0_0] min-h-px relative rounded-[8px] w-full" />
    </div>
  );
}

function Frame19378Desktop() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-node-id="141:261">
      <div className="content-stretch flex gap-[24px] items-start px-[32px] relative size-full">
        <Column1Desktop />
        <Column className="cursor-pointer drop-shadow-[0px_4px_4px_#00000026] flex-[1_0_0] h-full min-w-px relative rounded-[8px]" />
        <Column3Desktop />
      </div>
    </div>
  );
}

function DesktopDesktop() {
  return (
    <div className="bg-[#f3f3f3] content-stretch flex flex-col items-start py-[24px] relative size-full" data-breakpoint="true" data-breakpoint-id="node-141_232" data-height="800" data-name="Desktop" data-node-id="141:232" data-width="1280">
      <Frame19378Desktop />
    </div>
  );
}

function Desktop() {
  const { width } = useActiveBreakpoint();
  if (width < 800) {
    return <MobileMobile />;
  }
  if (width < 1280) {
    return <TabletTablet />;
  }
  return <DesktopDesktop />;
}

export default Desktop;