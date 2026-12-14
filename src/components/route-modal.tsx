"use client";

import { useEffect, useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { useRouter } from "next/navigation";

// A route rendered as a dialog: its URL is the open state, so closing goes back in history.
export function RouteModal({
  label,
  closeLabel,
  children,
}: {
  label: string;
  closeLabel: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(true);
  // cacheComponents keeps a left route mounted but hidden (<Activity>) and restores its state
  // on the next visit; effects re-run on that reveal, so reopen here.
  // eslint-disable-next-line react-hooks/set-state-in-effect -- the reveal is only observable as an effect
  useEffect(() => setOpen(true), []);

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) router.back();
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/50 transition-opacity duration-150 data-starting-style:opacity-0" />
        <Dialog.Viewport className="fixed inset-0 z-50 flex items-center justify-center sm:p-6">
          <Dialog.Popup
            aria-label={label}
            // The popup itself scrolls: a separate scrolling div becomes a Tab stop in Chrome
            // that Base UI's focus trap doesn't know about, letting focus escape the dialog.
            className="h-dvh w-full overflow-y-auto overscroll-contain bg-background shadow-xl transition-[opacity,scale] duration-150 outline-none data-starting-style:scale-[0.98] data-starting-style:opacity-0 sm:h-auto sm:max-h-[calc(100dvh-3rem)] sm:max-w-3xl sm:rounded-xl sm:border"
          >
            <div className="pointer-events-none sticky top-0 z-10 flex justify-end p-3">
              <Dialog.Close
                aria-label={closeLabel}
                className="pointer-events-auto rounded-md bg-background/80 p-2 text-muted-foreground backdrop-blur transition-colors hover:text-foreground"
              >
                <X className="size-5" />
              </Dialog.Close>
            </div>
            <div className="px-5 pb-10 sm:px-10">{children}</div>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
