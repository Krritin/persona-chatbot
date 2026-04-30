# Reflection — What I Learned Building This

_Approximately 470 words._

## What worked

The single biggest unlock was treating the system prompt as a **product spec for a personality**, not a list of instructions. My first drafts were a paragraph each ("You are Anshuman Singh, co-founder of Scaler. Be helpful and direct.") and the output was unmistakably ChatGPT in a name tag. The shift came when I started writing each prompt in nine explicit sections — identity, who you are, communication style, what you care about, chain-of-thought, output format, constraints, few-shot examples, closing rule. Once the prompt looked like a job description handed to an actor, the persona started showing up.

A second thing that worked: **redundant guardrails**. I wrote "no emojis" three times across each prompt — once in the style section, once in the constraints, and implicitly in the few-shot examples (which contain none). Saying it once was not enough; the model regressed within four turns. Saying it three times in different framings made the rule sticky.

The third thing that worked was **few-shot examples that demonstrated reframing, not just answering**. My Anshuman prompt got noticeably better when example #1 became "this is a false binary, and most people get stuck because they treat it that way" instead of a polite, well-structured answer. Real personas don't just answer — they push back, redirect, and ask better questions. Examples have to model *that*.

## What GIGO taught me

GIGO — garbage in, garbage out — felt obvious before I started. It is not. It is a discipline.

I caught myself, repeatedly, writing constraints like "be authentic" or "sound real". These mean nothing to the model. The version that worked was specific: "never use exclamation marks for hype", "never promise specific outcomes", "never start with 'great question!'". Specificity is the whole game.

The flip side: when I wrote a sloppy few-shot example — say, an Abhimanyu reply that ended in motivational-poster language because I rushed — every subsequent reply from that persona drifted toward motivational poster. The model imitates examples ruthlessly. One sloppy example poisoned twenty real conversations until I went back and rewrote it. **The model is a mirror with a delay.** Whatever vagueness I put in, I would see in production.

## What I would improve

If I had another week:

1. **Streaming responses.** Right now the user waits for the full reply. Streaming would feel more like a real conversation, especially for Kshitij's longer DSA walkthroughs.
2. **Per-persona memory of "what was already discussed"** within a session — currently the model has the chat history but no high-level summary of "this user is preparing for FAANG interviews", which would deepen later replies.
3. **A more structured evaluation harness.** I tested manually with five control questions; a small automated eval comparing outputs against rubric criteria (voice, length, no-emoji, asks-followup) would have caught regressions faster.
4. **Better screenshots and a 30-second screen recording in the README** to make the deployed experience legible to evaluators in 10 seconds.
