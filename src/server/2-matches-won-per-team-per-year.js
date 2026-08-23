// Number of matches won per team per year in IPL.

function noOfMatchesWonPerTeamPerYear(matches){
    let matchesWonPerTeamPerYear={};
    for(let match of matches){
        if(!matchesWonPerTeamPerYear[match.season]){
            matchesWonPerTeamPerYear[match.season]={};
        }
        if(!matchesWonPerTeamPerYear[match.season][match.winner]){
            matchesWonPerTeamPerYear[match.season][match.winner]=0;
        }
        matchesWonPerTeamPerYear[match.season][match.winner]++;
    }
    return matchesWonPerTeamPerYear;
}

module.exports = noOfMatchesWonPerTeamPerYear;