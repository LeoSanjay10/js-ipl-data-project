// Find a player who has won the highest number of Player of the Match awards for each season

function playerWithMostMotm(matches){
    let playersMotm = {};
    for(let match of matches){
        if(!playersMotm[match.season]){
            playersMotm[match.season]={};
        }
        if(!playersMotm[match.season][match.player_of_match]){
            playersMotm[match.season][match.player_of_match] = 0;
        }
        playersMotm[match.season][match.player_of_match]++;
    }
    let playerMotmEachSeason={};
    for(let season in playersMotm){
        let max=0;
        let playername;
        for(let player in playersMotm[season]){
            if(playersMotm[season][player] > max){
                max=playersMotm[season][player];
                playername = player;
            }
        }
        playerMotmEachSeason[season] = playername;
    }
    return playerMotmEachSeason;
}

module.exports = playerWithMostMotm;