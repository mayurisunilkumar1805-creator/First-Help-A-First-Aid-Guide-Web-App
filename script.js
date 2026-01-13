const guideData = [
  {
    title: "Burns",
    instructions:
      "Cool the burn under running water for at least 10 minutes. Do not apply ice or creams. Cover loosely with a clean cloth. Seek medical help for large or blistering burns."
  },
  {
    title: "CPR",
    instructions:
      "Check responsiveness. Call emergency services. Start chest compressions (100–120 per minute). Give 2 rescue breaths if trained. Continue until help arrives."
  },
  {
    title: "Cuts",
    instructions:
      "Apply pressure to stop bleeding. Clean the wound with water. Apply antiseptic and bandage. Seek help if deep or bleeding doesn’t stop."
  },
  {
    title: "Choking (Adult)",
    instructions:
      "Ask if they can speak or cough. If not, give 5 back blows followed by 5 abdominal thrusts (Heimlich). Repeat until object is expelled or help arrives."
  },
  {
    title: "Snake Bite",
    instructions:
      "Keep person still. Immobilize the bitten area below heart level. Do NOT suck venom or apply tourniquet. Seek immediate medical help."
  },
  {
    title: "Poisoning",
    instructions:
      "Do not induce vomiting unless instructed. Call poison control. If unconscious, check breathing and place in recovery position."
  },
  {
    title: "Road Accident",
    instructions:
      "Ensure safety. Check responsiveness. Call emergency. Do not move victim unless in danger. Stop bleeding and keep person calm."
  }
];

function loadGuides() {
  const container = document.getElementById("guidesContainer");
  container.innerHTML = "";

  guideData.forEach((guide) => {
    const div = document.createElement("div");
    div.className = "guide";
    div.innerHTML = `<h3>${guide.title}</h3><p>${guide.instructions}</p>`;
    container.appendChild(div);
  });
}

function filterGuides() {
  const query = document.getElementById("searchBox").value.toLowerCase();
  const filtered = guideData.filter(
    guide =>
      guide.title.toLowerCase().includes(query) ||
      guide.instructions.toLowerCase().includes(query)
  );

  const container = document.getElementById("guidesContainer");
  container.innerHTML = "";

  filtered.forEach((guide) => {
    const div = document.createElement("div");
    div.className = "guide";
    div.innerHTML = `<h3>${guide.title}</h3><p>${guide.instructions}</p>`;
    container.appendChild(div);
  });
}

loadGuides();
