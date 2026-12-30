# ATS Connect motion notes

| Frame / area | Trigger and behavior | Timing |
| --- | --- | --- |
| Landing hero | Eyebrow, heading, description, and actions fade up on entry, in that order. The roadmap, passport, and opportunity cards enter in layers. | 600 ms ease-out per element, with short stagger offsets |
| Landing hero cards | Fine-pointer movement offsets the three cards by different amounts; they return to rest on pointer exit. | 500 ms ease-out; no touch parallax |
| How it works, features, dashboard preview, final CTA | Each section reveals once on first viewport entry. Content remains visible when the observer is unavailable. | 600 ms ease-out |
| Dashboard roadmap strip | The line draws once from the inline start, following RTL or LTR. | 700 ms ease-out |
| Dashboard completion ring and skill bars | Fill once when first seen. Visible values and labels come from current state and do not count up. | 700 ms ring / 600 ms bars, ease-out |
| Registration, welcome, setup, track selection, roadmap ready, admin tables | No entry motion on forms or tables. Sign-up progress changes immediately. | None |

With reduced motion enabled, the cards remain still, and indicators appear at their final values.
