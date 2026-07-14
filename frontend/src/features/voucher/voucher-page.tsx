import { VoucherForm } from "./components/voucher-form";
import { ThemeToggle } from "@/components/theme-toggle";

export function VoucherPage() {
  return (
    <main className="min-h-screen bg-background p-6 text-foreground">
      <div className="mx-auto flex max-w-2xl flex-col gap-6 py-10">
        <div className="flex justify-end">
          <ThemeToggle />
        </div>

        <VoucherForm />
      </div>
    </main>
  );
}
