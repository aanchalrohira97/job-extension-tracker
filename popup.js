// Tab switching
const applicationsTab = document.getElementById("applicationsTab");
const referralsTab = document.getElementById("referralsTab");
const applications = document.getElementById("applications");
const referrals = document.getElementById("referrals");
const today = new Date().toISOString().split("T")[0];
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzsKWBxoVXfZ3TEawwMon9GV-R-21u_Rl_mG-Mp3MG3IevtDLShHLGZMtVqpBN1ayU9/exec";

applicationsTab.onclick = () => {
  applicationsTab.classList.add("active");
  referralsTab.classList.remove("active");
  applications.classList.remove("hidden");
  referrals.classList.add("hidden");
};

referralsTab.onclick = () => {
  referralsTab.classList.add("active");
  applicationsTab.classList.remove("active");
  referrals.classList.remove("hidden");
  applications.classList.add("hidden");
};

// Save application
document.getElementById("saveApplication").onclick = () => {
    const payload = {
      type: "application",
      company: appCompany.value,
      position: appPosition.value,
      date: appDate.value,
      status: appStatus.value
    };
  
    fetch(SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify(payload),
        headers: { "Content-Type": "application/json" },
        mode: "no-cors"
      });
      
  };

// Save referral
document.getElementById("saveReferral").onclick = () => {
    const payload = {
      type: "referral",
      company: refCompany.value,
      person: refPerson.value,
      date: refDate.value,
      status: refStatus.value
    };
  
    fetch(SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify(payload),
        headers: { "Content-Type": "application/json" },
        mode: "no-cors"
    });
      
  };
  

document.getElementById("refDate").value = today;
document.getElementById("appDate").value=today;