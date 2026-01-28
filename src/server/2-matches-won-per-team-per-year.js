// Number of matches won per team per year in IPL.

const noOfMatchesWonPerTeamPerYear = (matches) => {
    const matchesWonPerTeamPerYear = matches.reduce( (acc,match) => {
        let winner = match.winner;
        let season = match.season;
        if(!acc[season]){
            acc[season] = {};
        }
        if(!acc[season][winner]){
            acc[season][winner] = 0;
        }
        acc[season][winner]++
        return acc;
    },{})
    return matchesWonPerTeamPerYear
};

module.exports = noOfMatchesWonPerTeamPerYear;