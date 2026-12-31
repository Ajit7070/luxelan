import ClearSight from "@/components/clear-sight/clearsight";
import LetsTalk from "@/components/layout/LetsTalk";
import "./clearsight.css";

export const metadata = {
  title: "Clear Sight | Luxélan",
  description:
    "Discover Clear Sight by Luxélan — a new perspective on thoughtful design and innovation.",
};

export default function ClearSightPage() {
  return(
      <>
        <ClearSight />
        <LetsTalk />
      </>
    );
}