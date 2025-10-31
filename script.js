const body = document.querySelector("body"),
      nav = document.querySelector("nav"),
      modeToggle = document.querySelector(".darktheme"),
      chatbotToggle = document.querySelector(".chatbot");


      modeToggle.addEventListener("click",()=>{
        modeToggle.classList.toggle("active");
        body.classList.toggle("dark"); 
      });

      chatbotToggle.addEventListener("click",()=>{
        chatbotToggle.classList.toggle("active");
      });


// main code 
// ==================== Drug Safety Database ====================
// === Mock Drug Database (safe dosage & frequency info) ===
const drugDatabase = {
  "aspirin": { minDose: 75, maxDose: 325, allowedFrequencies: ["option1", "option2"], minAge: 12 },
  "paracetamol": { minDose: 250, maxDose: 1000, allowedFrequencies: ["option1", "option2", "option3"], minAge: 0 },
  "ibuprofen": { minDose: 200, maxDose: 800, allowedFrequencies: ["option1", "option2", "option3"], minAge: 6 },
  "amoxicillin": { minDose: 250, maxDose: 1000, allowedFrequencies: ["option2", "option3"], minAge: 0 },
  "metformin": { minDose: 500, maxDose: 2000, allowedFrequencies: ["option1", "option2"], minAge: 10 },
  "atorvastatin": { minDose: 10, maxDose: 80, allowedFrequencies: ["option1"], minAge: 18 },
  "omeprazole": { minDose: 20, maxDose: 40, allowedFrequencies: ["option1"], minAge: 12 },
  "losartan": { minDose: 25, maxDose: 100, allowedFrequencies: ["option1"], minAge: 18 },
  "cetirizine": { minDose: 5, maxDose: 10, allowedFrequencies: ["option1"], minAge: 6 },
  "azithromycin": { minDose: 250, maxDose: 500, allowedFrequencies: ["option1"], minAge: 0 }
};

// === Element references ===
const drugNameInput = document.getElementById("drugName");
const dosageInput = document.getElementById("dosage");
const ageInput = document.getElementById("age");
const frequencySelect = document.getElementById("choices");
const addDrugBtn = document.getElementById("addDrugBtn");
const checkBtn = document.getElementById("checkBtn");
const counterDisplay = document.getElementById("drugCounter");

// === Internal storage for added drugs ===
let userDrugs = [];

// Frequency mapping for display
const frequencyMap = {
  option1: "Once daily",
  option2: "Twice daily",
  option3: "Three times daily",
  option4: "Four times daily",
  option5: "Once a week"
};

// === Validation logic ===
function validateDrug(drugName, dosage, age, frequency) {
  const key = drugName.toLowerCase().trim();
  const drugInfo = drugDatabase[key];

  if (!drugInfo) {
    return { valid: false, message: `❌ The drug "${drugName}" is not in our database.` };
  }

  if (age < drugInfo.minAge) {
    return { valid: false, message: `⚠️ "${drugName}" is not recommended for patients below age ${drugInfo.minAge}.` };
  }

  if (dosage < drugInfo.minDose || dosage > drugInfo.maxDose) {
    return {
      valid: false,
      message: `⚠️ The dosage ${dosage} mg for "${drugName}" is outside the safe range (${drugInfo.minDose}-${drugInfo.maxDose} mg).`
    };
  }

  if (!drugInfo.allowedFrequencies.includes(frequency)) {
    return {
      valid: false,
      message: `⚠️ Frequency "${frequencyMap[frequency]}" is not recommended for "${drugName}".`
    };
  }

  return { valid: true };
}

// === Add Drug Button ===
addDrugBtn.addEventListener("click", () => {
  const drugName = drugNameInput.value.trim();
  const dosage = parseFloat(dosageInput.value);
  const age = parseInt(ageInput.value);
  const frequency = frequencySelect.value;

  if (!drugName || isNaN(dosage) || isNaN(age)) {
    alert("⚠️ Please fill in all fields before adding.");
    return;
  }

  const result = validateDrug(drugName, dosage, age, frequency);
  if (!result.valid) {
    alert(result.message);
    return;
  }

  // Add to storage
  userDrugs.push({ drugName, dosage, age, frequency });

  // Update counter
  counterDisplay.textContent = userDrugs.length;

  // Confirm and reset form
  alert(`✅ ${drugName} (${dosage}mg, ${frequencyMap[frequency]}) added successfully.`);
  drugNameInput.value = "";
  dosageInput.value = "";
  ageInput.value = "";
  frequencySelect.value = "option1";
});

// === Check Button ===
checkBtn.addEventListener("click", (e) => {
  e.preventDefault();

  if (userDrugs.length === 0) {
    alert("⚠️ Please add at least one drug to check.");
    return;
  }

  // Check all drugs together
  let unsafeList = [];
  let safeList = [];

  for (let item of userDrugs) {
    const check = validateDrug(item.drugName, item.dosage, item.age, item.frequency);
    if (check.valid) safeList.push(item.drugName);
    else unsafeList.push(`${item.drugName}: ${check.message}`);
  }

  // Display results together
  let resultMsg = "🧾 Prescription Check Summary:\n\n";

  if (safeList.length > 0)
    resultMsg += `✅ Safe drugs:\n- ${safeList.join("\n- ")}\n\n`;

  if (unsafeList.length > 0)
    resultMsg += `❌ Issues found:\n${unsafeList.join("\n")}\n\n`;

  if (unsafeList.length === 0)
    resultMsg += "🎉 All entered drugs are within safe parameters!";

  alert(resultMsg);

  // Clear everything after checking
  userDrugs = [];
  counterDisplay.textContent = "0";
});


