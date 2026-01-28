// Find the number of times each team won the toss and also won the match

const noOfTimesWonTheTossAndMatch = (matches) => {
    const teamsWonTossAndMatch = matches.filter(match => match.toss_winner == match.winner).reduce((acc, match) => {
        if(!acc[match.winner]) acc[match.winner]=0;
        acc[match.winner]++;
        return acc;
    },{})
    return teamsWonTossAndMatch;
}

module.exports = noOfTimesWonTheTossAndMatch;