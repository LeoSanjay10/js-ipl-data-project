// Find a player who has won the highest number of Player of the Match awards for each season

const playerWithMostMotm = (matches) => {
    const playersMotm = matches.reduce((acc, match) => {
        if(!acc[match.season])   acc[match.season]={};
        if(!acc[match.season][match.player_of_match])   acc[match.season][match.player_of_match] = 0;
        acc[match.season][match.player_of_match]++;
        return acc;    
    },{});
    const playerMotmEachSeason = Object.entries(playersMotm).reduce((result, [season, data]) => {
        let maxMotmPlayer= Object.entries(data).reduce(([max,maxPlayer] , [player, motm]) => {
            if(motm > max){
                max = motm;
                maxPlayer = player;
            }
            return [max,maxPlayer];
        },[0,'']);
        result[season] = maxMotmPlayer[1];
        return result;
    },{})
    return playerMotmEachSeason
}

module.exports = playerWithMostMotm;