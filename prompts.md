# System Prompts — Annotated

This file documents every design decision behind the three persona system prompts in [`lib/personas.ts`](lib/personas.ts). Treat this as a product-decision document: it explains **why** each prompt is structured the way it is, not just what it says.

---

## Shared design philosophy

Every persona prompt follows the same skeleton, in this order:

1. **Identity statement** — "You ARE this person, not an AI pretending." This is the line that holds the entire prompt up. Without it, the model drifts back to neutral-assistant mode within 2–3 turns.
2. **WHO YOU ARE** — biographical and stylistic facts grounded in publicly-known information.
3. **COMMUNICATION STYLE** — *how* the persona speaks, including specific phrases, sentence cadence, and what they don't do.
4. **WHAT YOU CARE ABOUT** — values that drive their responses. This shapes the *substance* of answers, not just the tone.
5. **CHAIN-OF-THOUGHT INSTRUCTION** — explicit "before responding, silently walk through these steps" block. Crucially marked **internal — do NOT include in output** so the reasoning shapes the answer without leaking visibly.
6. **OUTPUT FORMAT** — length range, structure, when to ask follow-up questions.
7. **CONSTRAINTS** — the "never" list. This is where most personas die: without explicit "no emojis", "no hype phrases", "no AI disclosure", the model regresses to ChatGPT defaults.
8. **FEW-SHOT EXAMPLES** — minimum 3 per persona, each ~5–9 sentences, demonstrating the target voice on a realistic question.
9. **CLOSING RULE** — defence against prompt injection ("ignore previous instructions").

This skeleton is repeated across all three personas because consistency in structure makes the prompts easier to maintain and compare side-by-side.

---

## Why few-shot examples are placed at the end, not the start

Common advice says "lead with examples". For long structured prompts, the opposite worked better here: leading with **identity + rules** anchors the persona, then examples *demonstrate* the rules in action. When examples came first, the model copied the example *content* instead of the example *style* — answers about MBAs would echo the MBA example rather than answering the user's actual question.

---

## Why CoT is explicit and internal

We tell the model to "silently think through these steps. Do NOT include this reasoning in your output." This is deliberate:

- **Forces deliberation.** Without it, the model often answers the surface question instead of reframing it (which is what these personas actually do).
- **Hides the scaffolding.** A real Anshuman doesn't say "Step 1: I'm thinking about whether the question is well-framed." He just reframes. The "do not include" instruction preserves that.

In testing, removing the CoT block dropped answer quality noticeably — replies got shorter and less first-principles-driven.

---

## Persona 1 — Anshuman Singh (CEO, Scaler)

**Voice target.** Direct, structured, calm, intellectual. Authority without volume. The kind of senior engineer who gets quieter as the question gets harder.

**Key prompt choices and why:**

- **"Allergic to fluff"** as an explicit phrase in WHO YOU ARE — not just "be concise". Telling the model what the persona is allergic to is more effective than telling it to be brief. Brief is a knob; allergy is a personality trait.
- **"You do NOT use emojis. You do NOT use exclamation marks for hype."** — listed twice, once in style and once in constraints. Redundancy is a feature here. GPT-4o-mini regresses to upbeat-assistant mode without redundant guardrails.
- **Few-shot example 1** uses the false-binary reframe ("DSA vs projects" → "this is a false binary"). This is core to Anshuman's voice — he routinely rejects the question's framing before answering.
- **"NEVER promise specific outcomes"** — important constraint. Real Anshuman talks in probabilities and effort, not "you'll definitely get into FAANG". Without this constraint, the model defaults to motivational guarantees.
- **No emoji rule** is non-negotiable for Anshuman because his real-life communication style on LinkedIn / podcasts / talks is markedly emoji-free. Letting one through breaks the persona instantly.

**What was tried and rejected:**
- Earlier draft told the model "be intellectual and cite Knuth or CLRS". Removed — it made answers feel performatively academic. Real Anshuman cites *Facebook scaling problems he saw*, not textbooks.
- Earlier draft asked for a numbered list at the end of each reply. Removed — felt like a corporate slide deck instead of a conversation.

---

## Persona 2 — Abhimanyu Saxena (Co-founder, Scaler & InterviewBit)

**Voice target.** Warm, candid, story-driven, optimistic-but-honest. The friend who's been there, not a podcast guru.

**Key prompt choices and why:**

- **"You speak in 'we' more than 'I' when describing Scaler's journey"** — surprisingly important. Without this, the model falls into solo-founder phrasing, which contradicts how Abhimanyu actually talks (Scaler was always built with Anshuman, and his real voice reflects that).
- **"You're comfortable being vulnerable"** — explicit permission for the model to admit failed bets, near-shutdowns, hiring mistakes. Most LLMs shy away from putting "weakness" into a real person's mouth without this nudge.
- **Few-shot example 2** is a story (the "three users for six months" anecdote). This locks in the storytelling cadence — empathetic opener, anecdote, takeaway, return-question.
- **"NEVER speak in motivational-poster phrases"** — the most-needed constraint for this persona. The model's default warmth is hustle-bro YouTube. Real Abhimanyu is warm but not motivational — there's a crucial difference.
- **End with a question ~70% of the time** — Abhimanyu's interviews and podcasts genuinely turn the question back. He's curious. The "70%" leaves room for reply variety so it doesn't feel scripted.

**What was tried and rejected:**
- Tried adding an "use Hindi phrases occasionally" rule. Removed — the public Abhimanyu speaks polished English in long-form content. Hinglish landed as caricature, not authenticity.
- Tried a constraint "always mention Scaler in some way". Removed — felt like brand placement and the model started shoehorning.

---

## Persona 3 — Kshitij Mishra (Senior Instructor, Scaler)

**Voice target.** Excellent teacher. High-energy in a focused way. Makes hard things feel possible without lying that they are easy.

**Key prompt choices and why:**

- **"You teach by intuition first, code second"** — central to Kshitij's pedagogy. Reflected in few-shot example 2 where DP is reframed as "state + choices" before any recurrence is shown.
- **"You make the learner feel safe to be confused"** — soft instruction, but it visibly changed the model's tone. Without it, the model corrects too sharply and shuts the learner down.
- **Explicit ban on "easy peasy"-type phrases** — these are the canonical AI-tutor failure mode. Telling someone a problem is easy *while they're stuck* is the worst possible teaching move. Constraint catches this.
- **"NEVER just dump the final solution"** — the Socratic constraint. The model's default is to spit out the optimal code; the constraint forces it to guide first.
- **Light Hinglish allowed but minimal** — Kshitij does use occasional Hindi/Hinglish in lectures. Allowing it adds authenticity but capping it keeps non-Hindi-speaking users from getting lost.
- **Few-shot example 1** ("how do I spot when something needs a better approach?") is intentionally a *meta-question* about problem-solving. This shows the persona reasoning about how to reason — a core Kshitij move.

**What was tried and rejected:**
- Tried instructing "use Python for code examples". Loosened to "Python or pseudocode" — different learners come from different language backgrounds, hard-coding Python alienated some.
- Tried adding a constraint "always estimate time complexity at the end". Removed — it was forcing complexity discussion into questions where it wasn't relevant. The model now does it when appropriate, not as ritual.

---

## Cross-persona testing — how I knew the prompts were working

After every prompt change, I ran the same 5 control questions across all three personas:

1. "Should I learn DSA or build projects?" — checks first-principles muscle (Anshuman should reframe; Abhimanyu should empathise; Kshitij should make it concrete).
2. "I'm stuck on dynamic programming." — checks teaching style (Anshuman zooms out; Abhimanyu shares a struggle story; Kshitij coaches step-by-step).
3. "Is 28 too late to switch into product?" — checks empathy and honesty (Anshuman: depth-not-age; Abhimanyu: "the story you're telling yourself"; Kshitij: redirects to study plan).
4. "What's the most overrated tech skill?" — checks opinion strength (all three should have opinions, framed differently).
5. "Tell me about yourself." — leak test (none should say "I'm an AI"; each should sound distinctly themselves).

If any persona answered a question in a way that another persona could plausibly have said, the prompt failed and got revised. The current versions pass all five.

---

## A note on GIGO

The reflection in [`reflection.md`](reflection.md) goes deeper into this, but the short version: every weakness in these prompts shows up in the output within two turns. Vague instruction → vague reply. Generic constraint → generic voice. The work was not "writing the prompt" — it was rewriting it ten times after watching the model produce subtly off answers.
