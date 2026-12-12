'use strict';
// Add only approved local media and exact, approved transcript quotations.
// A sample quote is never an attributed statement. No external video loads on page entry.
const researcherStories=[
  {
    "id": "pierre",
    "name": "Pierre Deymier",
    "place": "University of Arizona",
    "topic": "Why compute with sound?",
    "quote": "What if vibrations could do more than carry energy? What if they could also carry and process information?",
    "question": "What inspired you to investigate acoustic analogues of quantum information?",
    "duration": "60 sec",
    "video": null,
    "poster": null,
    "captions": null,
    "transcript": null
  },
  {
    "id": "keith",
    "name": "Keith Runge",
    "place": "University of Arizona",
    "topic": "Changing the information",
    "quote": "Change the relationship between waves, and you can change the information they represent.",
    "question": "How can manipulating acoustic states produce mathematical transformations?",
    "duration": "60 sec",
    "video": null,
    "poster": null,
    "captions": null,
    "transcript": null
  },
  {
    "id": "sanmi",
    "name": "Akinsanmi Ige (Sanmi)",
    "place": "Wayne State University",
    "topic": "Secrets in sound",
    "quote": "A message can be hidden in the relationships between vibrations, rather than in the sound you hear.",
    "question": "How did your phi-bit experiments demonstrate information encoding and encryption?",
    "duration": "90 sec",
    "feature": true,
    "video": null,
    "poster": null,
    "captions": null,
    "transcript": null
  },
  {
    "id": "ilia",
    "name": "Ilia Kuk",
    "place": "University of Arizona",
    "topic": "Finding hidden patterns",
    "quote": "A repeating pattern can reveal itself when we look at information in a different way.",
    "question": "How did you adapt the period-finding step of Shor’s algorithm to acoustic phi-bits?",
    "duration": "90 sec",
    "video": null,
    "poster": null,
    "captions": null,
    "transcript": null
  },
  {
    "id": "andres",
    "name": "Andrés",
    "place": "University of Arizona",
    "topic": "Inside the laboratory",
    "quote": "The experiment is where we find out how the waves really behave.",
    "question": "Can you show us the current experimental setup and explain what you measure?",
    "duration": "120 sec",
    "video": null,
    "poster": null,
    "captions": null,
    "transcript": null
  },
  {
    "id": "arif",
    "name": "M. Arif Hasan",
    "place": "Wayne State University",
    "topic": "Engineering acoustic computation",
    "quote": "The way we design a mechanical system can shape how it processes information.",
    "question": "How do you engineer acoustic and elastic-bit systems for information processing?",
    "duration": "60 sec",
    "video": null,
    "poster": null,
    "captions": null,
    "transcript": null
  },
  {
    "id": "rochi",
    "name": "Abrar Nur E Faiaz (Rochi)",
    "place": "Wayne State University",
    "topic": "How information moves",
    "quote": "By modeling interacting mechanical systems, we can investigate how information is redistributed.",
    "question": "What can nonlinear mechanical systems teach us about information dynamics?",
    "duration": "60 sec",
    "video": null,
    "poster": null,
    "captions": null,
    "transcript": null
  }
];
(()=>{const dialog=document.getElementById('voice-dialog'),media=document.getElementById('voice-media'),question=document.getElementById('voice-question'),transcript=document.getElementById('voice-transcript'),close=document.getElementById('voice-close');let opener=null;function show(id){const story=researcherStories.find(s=>s.id===id);if(!story)return;document.getElementById('voice-title').textContent=story.topic;document.getElementById('voice-byline').textContent=story.name+' · '+story.place;media.replaceChildren();transcript.replaceChildren();question.textContent='';if(story.video&&story.captions&&story.transcript){const v=document.createElement('video');v.className='voice-video';v.controls=true;v.preload='none';v.playsInline=true;v.src=story.video;if(story.poster)v.poster=story.poster;const track=document.createElement('track');track.kind='captions';track.label='English';track.srclang='en';track.src=story.captions;track.default=true;v.append(track);media.append(v);const d=document.createElement('details'),s=document.createElement('summary'),p=document.createElement('p');s.textContent='Read interview transcript';p.textContent=story.transcript;d.append(s,p);transcript.append(d);}else{const panel=document.createElement('div');panel.className='voice-awaiting';const heading=document.createElement('strong');heading.textContent='Interview not yet available';const note=document.createElement('p');note.textContent='This is a preview of the interview viewer. No recording has been uploaded. Planned length: '+story.duration+'.';panel.append(heading,note);media.append(panel);question.textContent='Proposed interview question: '+story.question;}dialog.showModal();close.focus();}document.querySelectorAll('[data-voice]').forEach(b=>b.addEventListener('click',()=>{opener=b;show(b.dataset.voice)}));close.addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>{const v=media.querySelector('video');if(v){v.pause();v.removeAttribute('src');v.load()}media.replaceChildren();if(opener)opener.focus()});})();
