// Sponsors page: load sponsors from localStorage; Organisers can add and remove sponsors
const organiserSponsorBox = document.getElementById("organiserSponsorBox");
const addSponsorForm = document.getElementById("addSponsorForm");
const sponsorNameInput = document.getElementById("sponsorNameInput");
const sponsorTierInput = document.getElementById("sponsorTierInput");
const sponsorMsg = document.getElementById("sponsorMsg");

const goldSponsorsRow = document.getElementById("goldSponsorsRow");
const silverSponsorsRow = document.getElementById("silverSponsorsRow");

const sponsorInquiryBox = document.getElementById("sponsorInquiryBox");
const sponsorBtn = document.getElementById("sponsorContactBtn");
const contactInfo = document.getElementById("contactInfo");
let isShown = false;

const defaultSponsors = [
  { name: "TechNova Solutions", tier: "Gold" },
  { name: "CodeCraft Labs", tier: "Gold" },
  { name: "CampusByte", tier: "Silver" },
  { name: "NextGen Cloud", tier: "Silver" },
  { name: "PixelStudio", tier: "Silver" }
];

function isOrganiser() {
  const savedUser = localStorage.getItem("eventiq_user_v2");
  if (!savedUser) {
    return false;
  }
  const userObj = JSON.parse(savedUser);
  return userObj.role === "Event Organiser";
}

function getSponsors() {
  const saved = localStorage.getItem("eventiq_sponsors_v2");
  if (saved) {
    return JSON.parse(saved);
  }
  localStorage.setItem("eventiq_sponsors_v2", JSON.stringify(defaultSponsors));
  return defaultSponsors;
}

function renderSponsors() {
  const sponsors = getSponsors();
  const organiserMode = isOrganiser();

  goldSponsorsRow.innerHTML = "";
  silverSponsorsRow.innerHTML = "";

  let goldCount = 0;
  let silverCount = 0;

  for (let i = 0; i < sponsors.length; i++) {
    const sp = sponsors[i];

    const card = document.createElement("div");
    if (sp.tier === "Gold") {
      card.className = "sponsor-card gold";
    } else {
      card.className = "sponsor-card";
    }

    const title = document.createElement("div");
    title.innerText = sp.name;
    card.appendChild(title);

    if (organiserMode) {
      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "remove-btn";
      removeBtn.innerText = "Remove";
      removeBtn.addEventListener("click", function () {
        sponsors.splice(i, 1);
        localStorage.setItem("eventiq_sponsors_v2", JSON.stringify(sponsors));
        sponsorMsg.innerText = "Removed " + sp.name + ".";
        renderSponsors();
      });
      card.appendChild(removeBtn);
    }

    if (sp.tier === "Gold") {
      goldCount = goldCount + 1;
      goldSponsorsRow.appendChild(card);
    } else {
      silverCount = silverCount + 1;
      silverSponsorsRow.appendChild(card);
    }
  }

  if (goldCount === 0) {
    const p = document.createElement("p");
    p.className = "empty-note";
    p.innerText = "No Gold sponsors added yet.";
    goldSponsorsRow.appendChild(p);
  }

  if (silverCount === 0) {
    const p = document.createElement("p");
    p.className = "empty-note";
    p.innerText = "No Silver sponsors added yet.";
    silverSponsorsRow.appendChild(p);
  }
}

if (isOrganiser()) {
  organiserSponsorBox.style.display = "block";
  sponsorInquiryBox.style.display = "none";
}

addSponsorForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = sponsorNameInput.value.trim();
  const tier = sponsorTierInput.value;

  if (name === "") {
    return;
  }

  const sponsors = getSponsors();
  sponsors.push({ name: name, tier: tier });
  localStorage.setItem("eventiq_sponsors_v2", JSON.stringify(sponsors));

  sponsorMsg.innerText = "Added " + name + " (" + tier + " Sponsor)!";
  addSponsorForm.reset();
  renderSponsors();
});

sponsorBtn.addEventListener("click", function () {
  if (isShown === false) {
    contactInfo.style.display = "block";
    sponsorBtn.innerText = "Hide Contact Info";
    isShown = true;
  } else {
    contactInfo.style.display = "none";
    sponsorBtn.innerText = "Contact Sponsorship Team";
    isShown = false;
  }
});

renderSponsors();
