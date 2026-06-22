import React from "react";

export default function BackgroundGrid() {
  return (
    <div className="fixed inset-0 -z-50 h-full w-full bg-[#030307] overflow-hidden">
      {/* Background grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      />
      
      {/* Sleek Cyber Glow Effects */}
      <div className="absolute top-[-15%] left-[-10%] h-[600px] w-[600px] rounded-full bg-brand-purple/[0.07] blur-[130px] animate-pulse-slow" />
      <div className="absolute bottom-[-15%] right-[-10%] h-[650px] w-[650px] rounded-full bg-brand-blue/[0.08] blur-[140px] animate-pulse-slow [animation-delay:4s]" />
      
      {/* Additional interactive ambient lights */}
      <div className="absolute top-[25%] right-[15%] h-[350px] w-[350px] rounded-full bg-brand-purple/[0.04] blur-[100px] animate-float" />
      <div className="absolute bottom-[35%] left-[5%] h-[400px] w-[400px] rounded-full bg-brand-blue/[0.04] blur-[110px] animate-float [animation-delay:3s]" />
      
      {/* Grid Overlay Mask (fade-out at edges) */}
      <div className="absolute inset-0" 
        style={{
          background: "radial-gradient(circle at 50% 50%, transparent 20%, #030307 95%)"
        }}
      />
    </div>
  );
}
