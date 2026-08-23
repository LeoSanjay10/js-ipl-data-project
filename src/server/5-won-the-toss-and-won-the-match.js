// Find the number of times each team won the toss and also won the match

function noOfTimesWonTheTossAndMatch(matches){
    let teamsWonTossAndMatch={}
    for(let match of matches){
        if(match.toss_winner == match.winner){
            if(!teamsWonTossAndMatch[match.winner]) teamsWonTossAndMatch[match.winner]=0;
            teamsWonTossAndMatch[match.winner]++;
        }
    }
    return teamsWonTossAndMatch;
}

module.exports = noOfTimesWonTheTossAndMatch;