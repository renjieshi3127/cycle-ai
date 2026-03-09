import { motion, AnimatePresence } from 'motion/react';
import svgPaths from "../../imports/svg-layrhgmz0l";
import imgImageGoogleLogo from "@/assets/b4cb9ee85a07ff68110b6cd3c00cb22cb9c86ee4.png";
import imgImageAppleLogo from "@/assets/624d3dc5973f8d93689a663431586e33fdcef713.png";
import { toast } from 'sonner';
import { useState, useEffect } from 'react';
import { ChevronLeft } from 'lucide-react';
import { OTPInput, SlotProps } from 'input-otp';

// Background Gradients
function BackgroundGradient1() {
  return <div className="absolute bg-[rgba(231,0,11,0.1)] blur-[64px] left-[-40px] rounded-[34867400px] size-[128px] top-[447.86px]" data-name="Container" />;
}

function BackgroundGradient2() {
  return <div className="absolute bg-[rgba(231,0,11,0.1)] blur-[64px] left-[247.06px] rounded-[34867400px] size-[128px] top-[447.86px]" data-name="Container" />;
}

function BackgroundOverlay() {
  return <div className="absolute h-[535.85px] left-0 opacity-10 top-0 w-[335.055px] pointer-events-none" data-name="Container" style={{ backgroundImage: "url(\'data:image/svg+xml;utf8,<svg viewBox=\\'0 0 335.05 535.85\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%\\' width=\\'100%\\' fill=\\'url(%23grad)\\' opacity=\\'1\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(0 -31.599 -31.599 0 167.53 267.93)\\'><stop stop-color=\\'rgba(255,0,0,1)\\' offset=\\'0.0029846\\'/><stop stop-color=\\'rgba(0,0,0,0)\\' offset=\\'0.0029846\\'/></radialGradient></defs></svg>\')" }} />;
}

// Logo Component
function Logo() {
  return (
    <div className="relative w-[80px] h-[96px] mx-auto mb-6 shrink-0">
      {/* Background glow */}
      <div className="absolute bg-[rgba(43,127,255,0.2)] blur-[24px] h-[144px] left-[-20px] opacity-78 rounded-full top-[-24px] w-[120px]" />
      
      {/* Main Container */}
      <div className="absolute bg-gradient-to-b border-[#51a2ff] border-[1px] border-solid from-[#2b7fff] h-[96px] left-0 rounded-[14px] shadow-[0px_0px_15px_0px_rgba(59,130,246,0.5)] to-[#1447e6] top-0 w-[80px]">
        {/* Decorative elements */}
        <div className="absolute bg-[rgba(255,255,255,0.2)] flex items-center justify-center left-[19px] rounded-full size-[40px] top-[14px]">
          <div className="relative size-[24px]">
            <svg className="block size-full" fill="none" viewBox="0 0 24 24">
              <g>
                <path d={svgPaths.p2515e980} fill="white" />
                <path d={svgPaths.p2515e980} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p37e70000} fill="white" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </g>
            </svg>
          </div>
        </div>
        <div className="absolute bg-[rgba(255,255,255,0.3)] h-[6px] left-[15px] rounded-full top-[62px] w-[48px]" />
        <div className="absolute bg-[rgba(255,255,255,0.3)] h-[6px] left-[23px] rounded-full top-[74px] w-[32px]" />
        
        {/* Floating icon */}
        <div className="absolute flex items-center justify-center left-[57px] size-[36px] top-[69px]">
          <div className="flex-none rotate-12">
            <div className="bg-[#155dfc] flex flex-col items-start p-[8px] relative rounded-[10px] size-[30px]">
              <div aria-hidden="true" className="absolute border-[#0a0a0a] border-[1px] border-solid inset-0 pointer-events-none rounded-[10px] shadow-lg" />
              <div className="relative w-full h-[16px]">
                <svg className="block w-full h-full" fill="none" viewBox="0 0 12.44 14.66">
                  <path d={svgPaths.p2a5a0900} fill="white" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3" />
                </svg>
                <div className="absolute top-[3px] right-[3px] w-[4px] h-[4px]">
                   <svg className="block w-full h-full" fill="none" viewBox="0 0 3.55 4">
                    <path d={svgPaths.p2f110000} fill="white" />
                    <path d={svgPaths.pf812e00} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Features List
function FeatureItem({ iconPath, text }: { iconPath: string; text: string }) {
  return (
    <div className="flex gap-3 items-center w-full">
      <div className="relative shrink-0 size-[32px] flex items-center justify-center">
        <div className="relative size-[24px]">
          <svg className="block size-full" fill="none" viewBox="0 0 24 24">
            <path d={iconPath} stroke="#51A2FF" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <p className="text-[#e5e7eb] text-[14px] leading-[20px] whitespace-nowrap">
        {text}
      </p>
    </div>
  );
}

function FeatureItemMultiplePaths({ paths, text }: { paths: string[]; text: string }) {
  return (
    <div className="flex gap-3 items-center w-full">
      <div className="relative shrink-0 size-[32px] flex items-center justify-center">
        <div className="relative size-[24px]">
          <svg className="block size-full" fill="none" viewBox="0 0 24 24">
            {paths.map((d, i) => (
              <path key={i} d={d} stroke="#51A2FF" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            ))}
            <path d="M9 9H9.01" stroke="#51A2FF" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            <path d="M15 9H15.01" stroke="#51A2FF" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <p className="text-[#e5e7eb] text-[14px] leading-[20px] whitespace-nowrap">
        {text}
      </p>
    </div>
  );
}

// Close Button
function CloseButton({ onClick, className }: { onClick?: () => void, className?: string }) {
  return (
    <div 
      className={`absolute size-8 flex items-center justify-center cursor-pointer opacity-70 hover:opacity-100 transition-opacity z-20 ${className}`} 
      onClick={onClick}
    >
      <div className="relative size-5">
        <svg className="block size-full" fill="none" viewBox="0 0 12 12">
          <path d={svgPaths.p597fc80} stroke="#99A1AF" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
          <path d={svgPaths.p1a5f1380} stroke="#99A1AF" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
        </svg>
      </div>
    </div>
  );
}

// Types for views
type Step = 'menu' | 'email' | 'otp';

export function LoginModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [step, setStep] = useState<Step>('menu');
  const [email, setEmail] = useState('');

  // Reset step when modal opens/closes
  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setStep('menu');
        setEmail('');
      }, 300); // Wait for exit animation
    }
  }, [isOpen]);

  const handleEmailSubmit = (emailValue: string) => {
    setEmail(emailValue);
    setStep('otp');
  };

  const handleLoginSuccess = () => {
    toast.success('Login Successful');
    onClose();
  };

  const handleBackToMenu = () => {
    setStep('menu');
  };

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        step === 'menu' ? (
          <MenuModal 
            key="menu" 
            onClose={onClose} 
            onEmailClick={() => setStep('email')} 
          />
        ) : (
          <FullScreenPage 
            key="page" 
            step={step} 
            email={email}
            onBack={step === 'email' ? handleBackToMenu : () => setStep('email')} 
            onSubmit={handleEmailSubmit} 
            onSuccess={handleLoginSuccess}
          />
        )
      )}
    </AnimatePresence>
  );
}

// Sub-components

function MenuModal({ onClose, onEmailClick }: { onClose: () => void; onEmailClick: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 font-sans">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative z-10 w-full max-w-[380px]"
      >
        <div className="bg-[#0a0a0a] border-[#e7000b] border-[1px] border-solid min-h-[540px] overflow-hidden rounded-[24px] shadow-2xl relative flex flex-col items-center pt-8 pb-6 px-6 font-sans">
          {/* Background Elements */}
          <BackgroundGradient1 />
          <BackgroundGradient2 />
          <BackgroundOverlay />
          
          <CloseButton onClick={onClose} className="right-4 top-4" />

          {/* Menu Content */}
          <div className="w-full flex flex-col items-center mt-4 relative z-10">
            <Logo />
            
            <h2 className="font-bold text-[24px] leading-[30px] text-white text-center mb-1 w-full">
              Login to Save Your Chat
            </h2>
            
            <p className="text-[#99a1af] text-[14px] leading-[20px] text-center mb-6">
              More Rewards
            </p>

            <div className="flex flex-col gap-4 w-full mb-8 pl-4 pr-4">
              <FeatureItem 
                iconPath={svgPaths.p362dad80} 
                text="50 more Free Messages per Reset" 
              />
              <FeatureItemMultiplePaths 
                paths={[svgPaths.p32eddf00, svgPaths.p1d2d7e80]} 
                text="More Character Creation" 
              />
            </div>

            <div className="flex flex-col gap-3 w-full mb-6">
              {/* Google Button */}
              <div 
                className="bg-white h-[48px] rounded-full w-full cursor-pointer hover:bg-gray-100 active:scale-95 transition-all flex items-center justify-center gap-3 relative overflow-hidden" 
                onClick={() => toast.info('Google Sign in clicked')}
              >
                <img src={imgImageGoogleLogo} alt="Google" className="w-6 h-6 object-contain" />
                <span className="text-[#101828] text-[16px] whitespace-nowrap">
                  Sign in with Google
                </span>
              </div>

              {/* Apple Button */}
              <div 
                className="bg-white h-[48px] rounded-full w-full cursor-pointer hover:bg-gray-100 active:scale-95 transition-all flex items-center justify-center gap-3 relative overflow-hidden" 
                onClick={() => toast.info('Apple Sign in clicked')}
              >
                <img src={imgImageAppleLogo} alt="Apple" className="w-6 h-6 object-contain" />
                <span className="text-[#101828] text-[16px] whitespace-nowrap">
                  Sign in with Apple
                </span>
              </div>
            </div>

            {/* Email Link */}
            <div 
              className="cursor-pointer mt-auto" 
              onClick={onEmailClick}
            >
              <p className="text-[#6a7282] text-[14px] underline hover:text-white transition-colors whitespace-nowrap">
                Sign in with Email
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function FullScreenPage({ step, email, onBack, onSubmit, onSuccess }: { 
  step: 'email' | 'otp', 
  email: string, 
  onBack: () => void, 
  onSubmit: (email: string) => void,
  onSuccess: () => void 
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: '100%' }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: '100%' }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="fixed inset-0 z-50 bg-[#0a0a0a] flex flex-col font-sans overflow-hidden"
    >
      <div className="w-full max-w-md mx-auto h-full flex flex-col px-6 pt-8 pb-6 relative">
        <BackgroundGradient1 />
        <BackgroundGradient2 />
        
        <AnimatePresence mode="wait">
          {step === 'email' ? (
            <motion.div
              key="email"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-1 flex flex-col z-10 w-full"
            >
              <EmailForm onBack={onBack} onSubmit={onSubmit} />
            </motion.div>
          ) : (
            <motion.div
              key="otp"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-1 flex flex-col z-10 w-full"
            >
              <OTPForm email={email} onBack={onBack} onSuccess={onSuccess} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function EmailForm({ onBack, onSubmit }: { onBack: () => void, onSubmit: (email: string) => void }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = () => {
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address');
      return;
    }
    setError('');
    onSubmit(email);
  };

  return (
    <div className="w-full flex flex-col h-full pt-2">
      <div className="flex items-center mb-8 w-full relative">
        <button 
          onClick={onBack}
          className="p-2 -ml-2 rounded-full hover:bg-white/10 text-white transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      </div>

      <h2 className="text-2xl font-bold text-white mb-8 text-center">Welcome to CycleAI</h2>

      <div className="flex flex-col gap-2 w-full mb-8">
        <label className="text-sm font-medium text-gray-400">Email</label>
        <input 
          type="email" 
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError('');
          }}
          className="w-full bg-[#1a1a1a] border border-[#333] rounded-xl px-4 py-3 text-white outline-none focus:border-[#51a2ff] transition-colors"
          placeholder="yourname@example.com"
        />
        {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
      </div>

      <button
        onClick={handleSubmit}
        className="w-full bg-[#e7000b] hover:bg-[#c50009] text-white font-medium py-3 rounded-full transition-colors active:scale-95"
      >
        Continue
      </button>

      <p className="text-gray-500 text-xs mt-6 text-center">
        We will send a verification code to your email.
      </p>
    </div>
  );
}

function OTPForm({ email, onBack, onSuccess }: { email: string, onBack: () => void, onSuccess: () => void }) {
  const [otp, setOtp] = useState('');
  const [countdown, setCountdown] = useState(59);
  const [canResend, setCanResend] = useState(false);
  const [isError, setIsError] = useState(false);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockoutTime, setLockoutTime] = useState<number | null>(null);
  const [lockoutRemaining, setLockoutRemaining] = useState(0);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else {
      setCanResend(true);
    }
  }, [countdown]);

  useEffect(() => {
    if (lockoutTime) {
      const interval = setInterval(() => {
        const remaining = Math.ceil((lockoutTime - Date.now()) / 1000);
        if (remaining <= 0) {
          setLockoutTime(null);
          setFailedAttempts(0);
          setIsError(false);
          setLockoutRemaining(0);
        } else {
          setLockoutRemaining(remaining);
        }
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [lockoutTime]);

  const handleResend = () => {
    if (lockoutTime) return;
    setCountdown(59);
    setCanResend(false);
    toast.info('Code resent');
  };

  useEffect(() => {
    if (otp.length === 6) {
      if (lockoutTime) return;

      if (otp === '111111') {
        // Error case
        const newAttempts = failedAttempts + 1;
        setFailedAttempts(newAttempts);
        setIsError(true);
        
        if (newAttempts >= 5) {
          const lockEnd = Date.now() + 5 * 60 * 1000;
          setLockoutTime(lockEnd);
          setLockoutRemaining(300);
          setOtp('');
          toast.error("Too many failed attempts. Please try again in 5 minutes.");
        } else {
          // Temporary error state before clearing
          toast.error("Invalid verification code");
          const timer = setTimeout(() => {
            setOtp('');
            setIsError(false);
          }, 800);
          return () => clearTimeout(timer);
        }
      } else if (otp === '222222') {
        // Simulate error style (without incrementing failure count)
        setIsError(true);
        toast.error("Invalid verification code");
        const timer = setTimeout(() => {
          setOtp('');
          setIsError(false);
        }, 800);
        return () => clearTimeout(timer);
      } else {
        // Success case
        setTimeout(() => {
          onSuccess();
        }, 500);
      }
    }
  }, [otp, lockoutTime, failedAttempts, onSuccess]);

  const formatLockoutTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full flex flex-col h-full pt-12">
      <div className="flex items-center w-full relative shrink-0 mb-8">
        <button 
          onClick={onBack}
          className="p-2 -ml-2 rounded-full hover:bg-white/10 text-white transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      </div>

      <h2 className="text-2xl font-bold text-white mb-2">Enter Verification Code</h2>
      <div className="text-gray-400 text-sm mb-8 flex flex-col">
        <span>Verification code sent to</span>
        <span className="text-white mt-1">{email}</span>
      </div>

      <div className="w-full flex justify-start mb-4">
        <OTPInput
          maxLength={6}
          value={otp}
          onChange={setOtp}
          disabled={!!lockoutTime}
          containerClassName={`group flex items-center ${lockoutTime ? 'opacity-50 pointer-events-none' : ''}`}
          render={({ slots }) => (
            <div className="flex gap-3">
              {slots.map((slot, idx) => (
                <Slot key={idx} {...slot} isError={isError} /> 
              ))}
            </div>
          )}
        />
      </div>

      <div className="mt-2 flex justify-start w-full pl-1">
        {lockoutTime ? (
          <span className="text-[#e7000b] text-sm font-medium">
            Locked. Try again in {formatLockoutTime(lockoutRemaining)}
          </span>
        ) : canResend ? (
          <button 
            onClick={handleResend}
            className="text-[#e7000b] text-sm font-medium hover:underline transition-all"
          >
            Resend Code
          </button>
        ) : (
          <span className="text-[#e7000b] text-sm font-medium">{countdown}s</span>
        )}
      </div>
    </div>
  );
}

function Slot(props: SlotProps & { isError?: boolean }) {
  return (
    <div
      className={`
        relative w-11 h-14 text-[24px]
        flex items-center justify-center
        transition-all duration-300
        bg-[#27272a] rounded-[12px]
        text-white font-medium
        ${props.isError 
          ? "ring-2 ring-red-500 bg-red-500/10" 
          : props.isActive 
            ? "ring-2 ring-[#51a2ff] bg-[#3f3f46]" 
            : ""
        }
      `}
    >
      {props.char !== null && <div>{props.char}</div>}
      {props.hasFakeCaret && !props.isError && (
        <div className="absolute pointer-events-none inset-0 flex items-center justify-center">
          <div className="w-[1.5px] h-6 bg-[#51a2ff] animate-pulse" />
        </div>
      )}
    </div>
  );
}
