// Cat's Out-of-Office — one short line, written by the cat.
//
// Judge brief (from the kit): on-subject auto-reply first, then genuinely
// funny, unmistakably feline, lands fast, and fresh rather than stock.
// So: no purr/claw/meow puns, no generic "napping, back Monday", no
// office-worker voice with cat words sprinkled on. The cat must think
// like a cat — territory, food access, warm spots, petty sovereignty —
// and the last clause must turn, not trail off.
//
// Drafts considered (voice / why rejected or kept):
//  1. "Out of office: my human is on vacation, so I have promoted the
//     robot vacuum to middle management and will review it from on top
//     of it." — Strong visual, self-important; runner-up, but the
//     vacuum-riding image is a well-worn internet cat trope.
//  2. "My human is away. I have reviewed your email, sat on it warmly
//     for six hours, and decided it can wait until someone opens a can
//     in this house." — Good priorities, but "sat on it" + can is two
//     stock beats and the ending softens instead of snapping.
//  3. "Auto-reply: the human is away, the house is mine, and your urgent
//     email has been filed under the rug with a dead moth." — Specific
//     and deadpan; "filed under the rug" is a human idiom first, cat
//     second. Close third.
//  4. "Thank you for your email. My human is on vacation, so I am in
//     charge; all requests will be considered after I finish sitting in
//     this empty box and pretending it is a corner office." — Box-as-
//     office is charming but heavily used; "pretending" explains the joke.
//  5. "My human is on vacation. Please direct all emergencies to the
//     neighbor with the can opener; I will be in the sunbeam,
//     unavailable in a way that took years to perfect." — Lovely last
//     clause, but sunbeam + can opener is the expected cat checklist.
//  6. "Out of office: my human left with a suitcase, so I have changed
//     the locks emotionally and will greet their return by sleeping on
//     the clean laundry." — "Changed the locks emotionally" is fresh;
//     laundry ending is a second, weaker joke competing with it.
//  7. "This is the cat. My human is on vacation and left me a sitter who
//     fills the bowl wrong, so I am forwarding your email to the void,
//     where I also put my favorite toy mouse." — Sitter detail is real,
//     but "the void" is internet voice, not cat voice.
//  8. "Auto-reply from the cat: the human is away, I have taken the good
//     chair, the warm laundry, and the moral high ground, and I will be
//     returning none of them." — Clean triple, moral high ground lands;
//     still a list joke, less surprising than a single turned image.
//  9. "The human is on vacation. In their absence I have knocked exactly
//     one thing off the counter, and I will not be taking questions
//     about which thing or why it was the expensive one." — Denial is
//     funny; knocking things off counters is the most stock cat act.
// 10. "My human is on vacation, so I am handling correspondence by
//     walking across the keyboard: expect a reply that is mostly the
//     letter g and a decision you did not ask for." — Keyboard-walking
//     is stock; the letter-g specificity nearly saves it.
// 11. "Out of office: my human is at the beach, I am at the window
//     judging the neighbor's dog, and between us I am the only one
//     doing my job." — Judging-the-dog is good; final clause is a
//     generic workplace gag any species could say.
// 12. "Thank you for writing. My human is away; I read your email at
//     4 a.m. by screaming at the bedroom door, which is also how I will
//     be handling all follow-ups." — 4 a.m. screaming is true cat, but
//     the logic linking it to email is muddy.
// 13. "The human is on vacation. I have been left with an automatic
//     feeder, a camera that talks in their voice, and absolutely no
//     intention of respecting either." — Modern and specific; ending is
//     attitude rather than a turn. Fourth place.
// 14. "My human is on vacation. I am the acting head of household, and
//     my first act was to vomit on the one rug that cannot be machine-
//     washed. Your email is next." — Very cat, very specific; gross-out
//     may read as cheap next to deadpan entries, and "your email is
//     next" is vague menace.
// 15. "Auto-reply: my human is away, so please lower your expectations
//     to floor level, where I will be lying in the exact spot you need
//     to walk." — Floor-level wordplay is neat but it's a pun structure,
//     and the brief warns against mild puns over real laughs.
// 16. "The human packed a suitcase, so I sat in it, was removed, and
//     have since filed a grievance with the sunbeam. Replies resume
//     when the can opener returns." — Bureaucratic cat is a good voice;
//     three beats (suitcase, grievance, can opener) crowd one line.
// 17. "My human is on vacation. I have been awake since 3 a.m. staring
//     at the hallway, and this email has been sitting on your keyboard
//     the whole time." — Eerie and funny, but it drifts off-subject:
//     it never quite behaves like an auto-reply.
// 18. FINAL: "Auto-reply from the cat: my human is on vacation and left
//     my care instructions on the fridge. I cannot read, but I knocked
//     the magnet off, so legally they no longer exist."
//     Why it wins: unmistakably an auto-reply with the owner on
//     vacation (criterion 1); the laugh is a logic turn, not a pun
//     (2); only a cat reasons that destroying the magnet annuls the
//     instructions — petty sovereignty plus a real feline act (3);
//     two short sentences, punch word last (4); fridge-magnet legalism
//     is not a stock cat joke (5). 171 characters, inside the 200 cap.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Auto-reply from the cat: my human is on vacation and left my care " +
  "instructions on the fridge. I cannot read, but I knocked the magnet " +
  "off, so legally they no longer exist.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line length ${LINE.length} outside gate 1..200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote entry.txt (${LINE.length} chars): ${LINE}`);
