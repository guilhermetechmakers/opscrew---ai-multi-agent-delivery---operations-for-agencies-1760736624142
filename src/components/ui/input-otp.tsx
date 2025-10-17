import * as React from "react"
import { Dot } from "lucide-react"

import { cn } from "@/lib/utils"

const OTPInputContext = React.createContext<{
  slots: Array<{ char: string; hasFakeCaret: boolean; isActive: boolean }>
  setValue: (value: string) => void
  value: string
  maxLength: number
}>({
  slots: [],
  setValue: () => {},
  value: "",
  maxLength: 0,
})

const OTPInput = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement> & {
    containerClassName?: string
    maxLength?: number
  }
>(({ className, containerClassName, maxLength = 6, ...props }, ref) => {
  const [value, setValue] = React.useState("")
  const [activeIndex, setActiveIndex] = React.useState(0)

  const slots = React.useMemo(() => {
    return Array.from({ length: maxLength }, (_, index) => ({
      char: value[index] || "",
      hasFakeCaret: activeIndex === index && value.length === index,
      isActive: activeIndex === index,
    }))
  }, [value, activeIndex, maxLength])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Backspace") {
      setValue((prev) => prev.slice(0, -1))
      setActiveIndex((prev) => Math.max(0, prev - 1))
    } else if (e.key.match(/[0-9]/) && value.length < maxLength) {
      setValue((prev) => prev + e.key)
      setActiveIndex((prev) => Math.min(maxLength - 1, prev + 1))
    }
  }

  return (
    <OTPInputContext.Provider value={{ slots, setValue, value, maxLength }}>
      <div
        className={cn(
          "flex items-center gap-2 has-[:disabled]:opacity-50",
          containerClassName
        )}
        onKeyDown={handleKeyDown}
        tabIndex={0}
      >
        <input
          ref={ref}
          className={cn("sr-only", className)}
          value={value}
          onChange={() => {}}
          maxLength={maxLength}
          {...props}
        />
        {slots.map((_, index) => (
          <InputOTPSlot key={index} index={index} />
        ))}
      </div>
    </OTPInputContext.Provider>
  )
})
OTPInput.displayName = "OTPInput"

const InputOTP = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement> & {
    containerClassName?: string
    maxLength?: number
  }
>((props, ref) => <OTPInput ref={ref} {...props} />)
InputOTP.displayName = "InputOTP"

const InputOTPGroup = React.forwardRef<
  React.ElementRef<"div">,
  React.ComponentPropsWithoutRef<"div">
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("flex items-center", className)} {...props} />
))
InputOTPGroup.displayName = "InputOTPGroup"

const InputOTPSlot = React.forwardRef<
  React.ElementRef<"div">,
  React.ComponentPropsWithoutRef<"div"> & { index: number }
>(({ index, className, ...props }, ref) => {
  const { slots } = React.useContext(OTPInputContext)
  const { char, hasFakeCaret, isActive } = slots[index] || { char: "", hasFakeCaret: false, isActive: false }

  return (
    <div
      ref={ref}
      className={cn(
        "relative flex h-10 w-10 items-center justify-center border-y border-r border-input text-sm transition-all first:rounded-l-md first:border-l last:rounded-r-md",
        isActive && "z-10 ring-2 ring-ring ring-offset-background",
        className
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-4 w-px animate-caret-blink bg-foreground duration-1000" />
        </div>
      )}
    </div>
  )
})
InputOTPSlot.displayName = "InputOTPSlot"

const InputOTPSeparator = React.forwardRef<
  React.ElementRef<"div">,
  React.ComponentPropsWithoutRef<"div">
>(({ ...props }, ref) => (
  <div ref={ref} role="separator" {...props}>
    <Dot />
  </div>
))
InputOTPSeparator.displayName = "InputOTPSeparator"

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator }