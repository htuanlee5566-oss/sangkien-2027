import CareerHistory from "./CareerHistory";

export default function EvaluationCard({ soldier }) {
  return (
    <CareerHistory items={soldier.lichsucongtac || []} />
  );
}

