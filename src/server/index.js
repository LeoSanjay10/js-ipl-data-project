const csv = require("csvtojson");
const fs = require("fs");
const path = require("path");

const deliveriescsv = "./src/data/deliveries.csv";   
const matchescsv = "./src/data/matches.csv";

const outputDir = "./src/public/output";

const matchesPerYear = require('./1-matches-per-year');
const noOfMatchesWonPerTeamPerYear = require('./2-matches-won-per-team-per-year');
const extrasPerTeam2016 = require('./3-extras-per-team-2016');
const topTenEconomicalBowlers2015 = require('./4-top-10-economical-bowlers-2015');
const noOfTimesWonTheTossAndMatch= require('./5-won-the-toss-and-won-the-match');
const playerWithMostMotm = require('./6-player-with-most-motm');
const strikeRateOfPlayer = require('./7-strike-rate-of-batsmen-each-season');
const highestNoofTimesDismissals = require('./8-player-dismisssed-by-another');
const bestEconomyInSuperOvers = require('./9-best-economy-in-super-over');

async function loadCSV() {
  const deliveries = await csv().fromFile(deliveriescsv);
  const matches= await csv().fromFile(matchescsv);
  

  const noOfMatchesPerYear = matchesPerYear(matches);
  const matchesWonPerTeamPerYear = noOfMatchesWonPerTeamPerYear(matches);
  const runsConcededPerTeam2016 = extrasPerTeam2016(matches,deliveries);
  const economyOfBowlers2015 = topTenEconomicalBowlers2015(matches, deliveries);
  const teamsWonTossAndMatch = noOfTimesWonTheTossAndMatch(matches);
  const mostMotm = playerWithMostMotm(matches);
  const strikeRateOfPlayerEachSeason = strikeRateOfPlayer(matches , deliveries);
  const dismissals = highestNoofTimesDismissals(deliveries);
  const economy = bestEconomyInSuperOvers(deliveries);
  
  fs.writeFileSync(path.join(outputDir, "matchesPerYear.json"), JSON.stringify(noOfMatchesPerYear, null, 2));
  fs.writeFileSync(path.join(outputDir, "matchesWonPerTeamPerYear.json"), JSON.stringify(matchesWonPerTeamPerYear, null, 2));
  fs.writeFileSync(path.join(outputDir, "extraRunsConcededPerTeamIn2016.json"), JSON.stringify(runsConcededPerTeam2016, null, 2));
  fs.writeFileSync(path.join(outputDir, "topTenEconomicalBowlersIn2015.json"), JSON.stringify(economyOfBowlers2015, null, 2));
  fs.writeFileSync(path.join(outputDir, "tossAndMatchWinner.json"), JSON.stringify(teamsWonTossAndMatch, null, 2));
  fs.writeFileSync(path.join(outputDir, "playerOfMatchEachSeason.json"), JSON.stringify(mostMotm, null, 2));
  fs.writeFileSync(path.join(outputDir, "strikeRateEachSeason.json"), JSON.stringify(strikeRateOfPlayerEachSeason, null, 2));
  fs.writeFileSync(path.join(outputDir, "mostDismissedPlayer.json"), JSON.stringify(dismissals, null, 2));
  fs.writeFileSync(path.join(outputDir, "bowlerWithBestEconomyInSuperOvers.json"), JSON.stringify(economy, null, 2));
}

loadCSV();