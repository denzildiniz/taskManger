type FooterProps = {
  text?: string;
};

export default function Footer({
  text = "© 2024 tentwenty. All rights reserved.",
}: FooterProps) {
  return (
    <footer className="w-full flex justify-center px-4 sm:px-6 mb-6">
      <div className="w-full max-w-[1280px] rounded-lg bg-white text-[#6B7280] shadow-[0px_1px_2px_-1px_#0000001A,0px_1px_3px_0px_#0000001A] px-4 sm:px-8 lg:px-12 py-4 sm:py-6 flex items-center justify-center text-sm">
        {text}
      </div>
    </footer>
  );
}
