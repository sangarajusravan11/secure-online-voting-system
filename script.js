// Load existing data or initialize
let voters = JSON.parse(localStorage.getItem("voters")) || {};
let votes = JSON.parse(localStorage.getItem("votes")) || {
  A: 0,
  B: 0,
  C: 0
};

// Register voter
function registerVoter() {
  let id = document.getElementById("voterId").value;

  if (id === "") {
    alert("Please enter Voter ID");
    return;
  }

  if (voters.hasOwnProperty(id)) {
    alert("Voter already registered");
  } else {
    voters[id] = false; // not voted yet
    localStorage.setItem("voters", JSON.stringify(voters));
    alert("Voter registered successfully");
  }
}

// Cast vote
function castVote() {
  let id = document.getElementById("voteVoterId").value;
  let candidate = document.getElementById("candidate").value;

  if (id === "") {
    alert("Please enter Voter ID");
    return;
  }

  if (!voters.hasOwnProperty(id)) {
    alert("Voter not registered");
    return;
  }

  if (voters[id] === true) {
    alert("You have already voted");
    return;
  }

  votes[candidate]++;
  voters[id] = true;

  localStorage.setItem("votes", JSON.stringify(votes));
  localStorage.setItem("voters", JSON.stringify(voters));

  alert("Vote cast successfully");
}

// Show results
function showResults() {
  let resultText =
    "Candidate A: " + votes.A + "<br>" +
    "Candidate B: " + votes.B + "<br>" +
    "Candidate C: " + votes.C;

  document.getElementById("results").innerHTML = resultText;
}