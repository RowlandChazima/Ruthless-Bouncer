let currentGuests = [];

function createBio(name, age) {
  return `Hi, my name is ${name} and I am ${age} years old.`;
}

function scanGuestList(guests) {
  let results = [];
  for (let i = 0; i < guests.length; i++) {
    if (guests[i].age >= 18) {
      results.push("Welcome " + guests[i].name);
    } else {
      results.push("Go home " + guests[i].name);
    }
  }
  return results;
}

function addGuest() {
  let name = document.getElementById("nameInput").value.trim();
  let age = parseInt(document.getElementById("ageInput").value);

  if (!name || isNaN(age)) {
    // Shake the bouncer if bad input
    let avatar = document.getElementById("bouncerAvatar");
    avatar.classList.remove("shake");
    void avatar.offsetWidth; // reflow trick to restart animation
    avatar.classList.add("shake");
    return;
  }

  let outputSection = document.getElementById("output");
  let verdictEmoji = document.getElementById("verdictEmoji");
  let verdictText = document.getElementById("verdictText");
  let bioSentence = document.getElementById("bioSentence");
  let verdictImage = document.getElementById("verdictImage");
  let bouncerAvatar = document.getElementById("bouncerAvatar");

  // Remove old state classes
  outputSection.classList.remove("hidden", "allowed", "denied");

  if (age >= 18) {
    // Allowed!
    outputSection.classList.add("allowed");
    verdictEmoji.innerText = "🎉";
    verdictText.innerText = `${name} is IN!`;
    bioSentence.innerText = createBio(name, age);
    verdictImage.innerText = "🥂🕺💃🎊";
    bouncerAvatar.innerText = "🤜";
  } else {
    // Denied!
    outputSection.classList.add("denied");
    verdictEmoji.innerText = "🚫";
    verdictText.innerText = `${name}... seriously?`;
    bioSentence.innerText = createBio(name, age);

    // Rotating funny "go home" images
    const goHomeEmojis = ["👶🍼😭", "🧒🎒🏠", "👦📚🏡", "🚸🙅‍♂️🚪", "🛴🏠💨"];
    let pick = goHomeEmojis[currentGuests.length % goHomeEmojis.length];
    verdictImage.innerText = pick;
    bouncerAvatar.innerText = "🛑";
  }

  // Add to global list
  currentGuests.push({ name: name, age: age });

  // Clear inputs
  document.getElementById("nameInput").value = "";
  document.getElementById("ageInput").value = "";
  document.getElementById("nameInput").focus();

  // Update the list
  renderTheList();
}

function renderTheList() {
  let display = document.getElementById("guestListDisplay");
  let pill = document.getElementById("countPill");

  pill.innerText = `${currentGuests.length} checked`;

  if (currentGuests.length === 0) {
    display.innerHTML = `<p class="empty-state">Nobody's been checked yet. Add your first guest above ☝️</p>`;
    return;
  }

  let messages = scanGuestList(currentGuests);
  let bigHTML = "";

  for (let i = 0; i < messages.length; i++) {
    if (messages[i].startsWith("Welcome")) {
      bigHTML += `
        <div class="guest-item in">
          <span class="item-icon">✅</span>
          <span class="item-name">${messages[i]}</span>
          <span class="item-tag">VIP</span>
        </div>`;
    } else {
      bigHTML += `
        <div class="guest-item out">
          <span class="item-icon">❌</span>
          <span class="item-name">${messages[i]}</span>
          <span class="item-tag">Nope</span>
        </div>`;
    }
  }

  display.innerHTML = bigHTML;
}

// Allow pressing Enter to submit
document.addEventListener("keydown", function (e) {
  if (e.key === "Enter") addGuest();
});
