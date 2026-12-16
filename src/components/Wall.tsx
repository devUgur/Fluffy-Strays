"use client";

import { type FormEvent, useId, useRef, useState } from "react";

import { StrayFigure } from "@/src/components/StrayFigure";
import { helps, type Species, strays, type Trait, TRAITS } from "@/src/content/site";
import { listed, whoWakesUp } from "@/src/lib/match";

const SPECIES: readonly { id: Species | null; label: string }[] = [
  { id: null, label: "Egal" },
  { id: "katze", label: "Katze" },
  { id: "hund", label: "Hund" },
];
const nameOf = (id: string) => strays.find((stray) => stray.id === id)?.name ?? id;

/**
 * The finder and the request in one: your wish wakes the animals on the wall, the chosen one tells its story, and
 * the request is already about it. Nothing is sent in this demo.
 */
export function Wall() {
  const id = useId();
  const [species, setSpecies] = useState<Species | null>(null);
  const [traits, setTraits] = useState<readonly Trait[]>([]);
  const [picked, setPicked] = useState<string | null>(null);
  const [help, setHelp] = useState<string>(helps[0].id);
  const [person, setPerson] = useState({ name: "", email: "" });
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [done, setDone] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  const { exact, awake } = whoWakesUp(strays, { species, traits });
  const chosen = strays.find((stray) => stray.id === (picked ?? awake[0])) ?? strays[0]!;
  const chosenAt = strays.indexOf(chosen);
  const all = awake.length === strays.length;

  function wish(change: () => void) {
    change();
    setPicked(null);
    setDone(false);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found: typeof errors = {};
    if (person.name.trim().length < 2) found.name = "Trag deinen Namen ein.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(person.email.trim())) found.email = "Trag eine E-Mail-Adresse ein, zum Beispiel name@beispiel.de.";
    setErrors(found);
    const first = found.name ? "name" : found.email ? "email" : null;
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    else setDone(true);
  }

  const field = (key: "name" | "email", label: string) => (
    <div>
      <label htmlFor={`${id}-${key}`} className="font-semibold">
        {label}
      </label>
      <input
        id={`${id}-${key}`}
        name={key}
        type={key === "email" ? "email" : "text"}
        autoComplete={key}
        required
        value={person[key]}
        onChange={(event) => {
          setPerson({ ...person, [key]: event.target.value });
          setErrors({ ...errors, [key]: undefined });
        }}
        aria-invalid={Boolean(errors[key])}
        aria-describedby={errors[key] ? `${id}-${key}-error` : undefined}
        className="mt-2 block min-h-13 w-full rounded-2xl border-2 border-ink bg-white px-4 text-lg aria-[invalid=true]:border-alarm"
      />
      {errors[key] ? (
        <p id={`${id}-${key}-error`} className="mt-2 font-medium text-alarm">
          {errors[key]}
        </p>
      ) : null}
    </div>
  );

  return (
    <>
      <section className="bg-plaster">
        <div className="mx-auto max-w-6xl px-5 pt-6 sm:px-8 sm:pt-10">
          <h1 className="font-display text-[clamp(2.9rem,9vw,6.5rem)] leading-[0.95]">Wer passt zu dir?</h1>
          <p className="mt-4 max-w-xl text-lg sm:text-xl">Auf der Mauer sitzen sechs Streuner. Sag, was du magst, und schau, wer aufwacht.</p>
          <div className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
            <fieldset>
              <legend className="sr-only">Tierart</legend>
              <div className="flex flex-wrap gap-2">
                {SPECIES.map((entry) => (
                  <label key={entry.label} className="chip">
                    <input type="radio" name="species" checked={species === entry.id} onChange={() => wish(() => setSpecies(entry.id))} className="sr-only" />
                    {entry.label}
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="sr-only">Wesen</legend>
              <div className="flex flex-wrap gap-2">
                {TRAITS.map((trait) => (
                  <label key={trait} className="chip">
                    <input type="checkbox" name="traits" checked={traits.includes(trait)} onChange={() => wish(() => setTraits(traits.includes(trait) ? traits.filter((entry) => entry !== trait) : [...traits, trait]))} className="sr-only" />
                    {trait}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
          <p className="mt-5 min-h-7 font-semibold" aria-live="polite">
            {all && exact ? "Alle sind wach. Tipp ein Tier an." : exact ? `${listed(awake.map(nameOf))} ${awake.length === 1 ? "ist" : "sind"} aufgewacht.` : all ? "Ganz passt niemand, aber jeder bringt etwas davon mit." : `Ganz passt niemand. Am nächsten dran: ${listed(awake.map(nameOf))}.`}
          </p>
        </div>

        <div className="wall">
          <div className="mx-auto grid max-w-6xl grid-cols-3 sm:grid-cols-6">
            {strays.map((stray, index) => {
              const isChosen = stray === chosen;
              return (
                <button
                  key={stray.id}
                  type="button"
                  aria-pressed={isChosen}
                  onClick={() => {
                    setPicked(stray.id);
                    setDone(false);
                  }}
                  className="seat"
                >
                  <StrayFigure stray={stray} awake={isChosen || awake.includes(stray.id)} gaze={Math.sign(chosenAt - index) as -1 | 0 | 1} />
                  <span className="seat-name">{stray.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative -mt-px bg-kerb text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-8 sm:px-8 sm:pb-24 sm:pt-12 lg:grid-cols-2 lg:gap-16">
          <div aria-live="polite">
            <h2 className="font-display text-5xl sm:text-7xl">{chosen.name}</h2>
            <p className="mt-2 text-lg text-lilac">
              {chosen.species === "katze" ? "Katze" : "Hund"}, {listed(chosen.traits)}
            </p>
            <p className="mt-6 max-w-lg text-xl sm:text-2xl">{chosen.story}</p>
            <p className="mt-6 text-lg">
              <span className="font-semibold">Braucht:</span> {chosen.need}
            </p>
            <p className="mt-8 max-w-lg text-lilac">{chosen.name} ist für diese Demo erfunden.</p>
          </div>

          <div className="rounded-[2rem] bg-white p-6 text-ink sm:p-9">
            {done ? (
              <div>
                <h3
                  ref={(element) => {
                    element?.focus();
                  }}
                  tabIndex={-1}
                  className="font-display text-3xl outline-none sm:text-4xl"
                >
                  {help === "pate" ? `Deine Patenschaft für ${chosen.name}` : `Dein Futter für ${chosen.name}`}
                </h3>
                <p className="mt-4 text-lg">Das ist eine Demo: Die Anfrage wurde weder gesendet noch gespeichert, und es fließt kein Geld.</p>
                <button type="button" onClick={() => setDone(false)} className="button mt-6">
                  Anfrage ändern
                </button>
              </div>
            ) : (
              <form method="post" ref={form} noValidate onSubmit={onSubmit} className="grid gap-6">
                <h3 className="font-display text-3xl sm:text-4xl">{chosen.name} helfen</h3>
                <fieldset>
                  <legend className="font-semibold">Wie möchtest du helfen?</legend>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    {helps.map((entry) => (
                      <label key={entry.id} className="option">
                        <input type="radio" name="help" value={entry.id} checked={help === entry.id} onChange={() => setHelp(entry.id)} className="sr-only" />
                        <span className="text-lg font-bold">{entry.name}</span>
                        <span>{entry.description}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                {field("name", "Dein Name")}
                {field("email", "Deine E-Mail-Adresse")}
                <button type="submit" className="button w-full">
                  {help === "pate" ? "Patenschaft anfragen" : "Futterspende anfragen"}
                </button>
                <p className="text-muted">In dieser Demo wird nichts gesendet und nichts bezahlt.</p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
