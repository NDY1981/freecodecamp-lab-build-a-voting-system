const poll = new Map();

function addOption(option) {
  if (!option || option.trim() == "") {
    return "Option cannot be empty.";
  }
  if (poll.has(option)) {
    return `Option "${option}" already exists.`;
  } else {
    poll.set(option, new Set());
    return `Option "${option}" added to the poll.`;
  }
}

function vote(option, voterId) {
  if (!poll.has(option)) {
    return `Option "${option}" does not exist.`;
  }

  const optionSet = poll.get(option);
  if (optionSet.has(voterId)) {
    return `Voter ${voterId} has already voted for "${option}".`;
  } else {
    optionSet.add(voterId);
    return `Voter ${voterId} voted for "${option}".`;
  }
}

function displayResults() {
  let pollResults = `Poll Results:\n`;
  poll.forEach((val, key) => {
    pollResults += `${key}: ${val.size} votes\n`;
  });
  return pollResults.trim();
}

console.log(addOption("Prop56"));
console.log(addOption("Prop34"));
console.log(addOption("Prop98"));
console.log(addOption("Prop56"));
console.log(vote("Prop56", 1228));
console.log(vote("Prop56", 1228));
console.log(vote("Prop23", 3453));
console.log(vote("Prop34", 8231));
console.log(vote("Prop34", 7304));
console.log(vote("Prop98", 6534));
console.log(vote("Prop98", 7301));
console.log(displayResults());