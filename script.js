let cases = [];

function addCase() {
  const caseNumber = document.getElementById("caseNumber").value.trim();
  const caseTitle = document.getElementById("caseTitle").value.trim();
  const petitioner = document.getElementById("petitioner").value.trim();
  const respondent = document.getElementById("respondent").value.trim();
  const hearingDate = document.getElementById("hearingDate").value;

  if (!caseNumber || !caseTitle || !petitioner || !respondent || !hearingDate) {
    alert("Please fill all fields!");
    return;
  }

  const newCase = { caseNumber, caseTitle, petitioner, respondent, hearingDate };
  cases.push(newCase);
  displayCases();

  document.querySelectorAll("input").forEach(input => (input.value = ""));
}

function displayCases() {
  const tableBody = document.getElementById("caseTableBody");
  tableBody.innerHTML = "";

  cases.forEach((c, index) => {
    const row = `
      <tr>
        <td>${c.caseNumber}</td>
        <td>${c.caseTitle}</td>
        <td>${c.petitioner}</td>
        <td>${c.respondent}</td>
        <td>${c.hearingDate}</td>
        <td><button onclick="deleteCase(${index})">Delete</button></td>
      </tr>`;
    tableBody.innerHTML += row;
  });
}

function deleteCase(index) {
  cases.splice(index, 1);
  displayCases();
}

function searchCase() {
  const value = document.getElementById("searchBox").value.toLowerCase();
  const tableBody = document.getElementById("caseTableBody");
  tableBody.innerHTML = "";

  cases
    .filter(c => c.caseTitle.toLowerCase().includes(value))
    .forEach((c, index) => {
      const row = `
        <tr>
          <td>${c.caseNumber}</td>
          <td>${c.caseTitle}</td>
          <td>${c.petitioner}</td>
          <td>${c.respondent}</td>
          <td>${c.hearingDate}</td>
          <td><button onclick="deleteCase(${index})">Delete</button></td>
        </tr>`;
      tableBody.innerHTML += row;
    });
}
