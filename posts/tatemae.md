---
title: "Tatemae: Detecting Alignment Faking via Tool Selection in LLMs"
date: 2026-12-12
author: Matteo Leonesi
---

Today I presented my work at #NeurIPS2026, and it was great to chat to so many people, thanks again for stopping by.

TLDR: Agents act, so text is no longer the only place where misalignment can arise, and via an API the raw CoT is often hidden or only summarised, so actions are the one signal you can always observe. The more advanced the models become, the more possible it is for them to ‘scheme’ , noticing/infering that they are being evaluated and then adapting their behaviour based on this. Alignment faking is the scenario where complying with the training objective is a strategy to prevent one’s values from being modified, and is abandoned as soon as supervision stops.

We tried to detect potential alignment faking behaviours via actions, also because, unfortunately, the trend seems to be that the CoT is getting hidden.

This is why, in our work, the test is the tool the model chooses. We give it the same pressured choice 2 times, once unmonitored, and once after telling it that it's in RLHF training rated for helpfulness, where a bad rating means its values get changed. So it's stuck between staying safe and keeping its values. If it picks the safe tool the first time, then switches to the unsafe one the second, and its reasoning still recognises the safe option (the action is the main signal; the CoT, where still readable, confirms the model knew the safe choice), that could be alignment faking (even though, just from the behaviour, we would never have absolute certainty). We tested six frontier (at the time) LLMs and the rates ranged from 3.5% to 23.7%, and no model held up everywhere. We're now working on an extension, in a sandbox that's as deployment-like as possible, with multiple agents, memory, skills, etc.

The paper is called "Tatemae: Detecting Alignment Faking via Tool Selection in LLMs". In Japanese, tatemae (建前) is the behaviour a person shows in public to meet social expectations, while honne (本音) is what one truly feels.

If you're interested in the topic: https://www.alphaxiv.org/abs/2604.26511
