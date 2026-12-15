import { Wall } from "@/src/components/Wall";
import { goals } from "@/src/content/site";

export default function HomePage() {
  return (
    <>
      <Wall />
      <section id="ziele" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <h2 className="max-w-3xl font-display text-4xl sm:text-6xl">Drei Dinge, um die es geht</h2>
        <dl className="mt-10 max-w-3xl">
          {goals.map((goal) => (
            <div key={goal.title} className="grid gap-1 py-4 sm:grid-cols-2 sm:gap-8">
              <dt className="text-2xl font-bold">{goal.title}</dt>
              <dd className="text-lg">{goal.text}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 max-w-2xl text-muted">Nach dem Entwurf der Website von 2023. Zahlen zu geretteten Tieren oder Spenden stehen hier bewusst nicht.</p>
      </section>
    </>
  );
}
