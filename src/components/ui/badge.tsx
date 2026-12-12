import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border px-2.5 py-0.5 text-xs font-code whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--ember) [&>svg]:pointer-events-none [&>svg]:size-3",
  {
    variants: {
      variant: {
        default: "border-(--ember)/25 bg-(--ember)/10 text-(--ember)",
        secondary: "border-(--paper)/15 bg-(--paper)/5 text-(--paper)",
        destructive: "border-destructive/20 bg-destructive/10 text-destructive",
        outline: "border-(--paper)/15 text-(--paper-dim)",
        ghost: "border-transparent text-(--paper-dim) hover:bg-(--paper)/5",
        link: "border-transparent text-(--ember) underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

function Badge({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
      },
      props
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  });
}

export { Badge, badgeVariants };
