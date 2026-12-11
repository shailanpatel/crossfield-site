import { EmptyState } from "@/components/EmptyState";
import { container } from "@/components/ui";

export default function NotFound() {
  return (
    <div className={`${container} py-24`}>
      <EmptyState title="Page not found" body="That page does not exist in this prototype." href="/" cta="Back to home" />
    </div>
  );
}
