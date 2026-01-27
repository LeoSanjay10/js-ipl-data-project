// Find the strike rate of a batsman for each season

function strikeRateOfPlayer(matches , deliveries){
    let matchIds={};
    for(let match of matches){
        matchIds[match.id]=match.season;
    }
    let strikeRate = {};
    for(let delivery of deliveries){
        if(!strikeRate[delivery.batsman]){
            strikeRate[delivery.batsman] = {};
        }
        if(!strikeRate[delivery.batsman][matchIds[delivery.match_id]]){
            strikeRate[delivery.batsman][matchIds[delivery.match_id]] = {};
            strikeRate[delivery.batsman][matchIds[delivery.match_id]].runs = 0;
            strikeRate[delivery.batsman][matchIds[delivery.match_id]].balls = 0;
        }
        strikeRate[delivery.batsman][matchIds[delivery.match_id]].runs += Number(delivery.batsman_runs);
        strikeRate[delivery.batsman][matchIds[delivery.match_id]].balls ++;
    }
    let strikeRateOfPlayerEachSeason = {};
    for(let player in strikeRate){
        if(!strikeRateOfPlayerEachSeason[player]){  
            strikeRateOfPlayerEachSeason[player] ={};
        }
        for(let season in strikeRate[player]){
            if(!strikeRateOfPlayerEachSeason[player][season]){
                strikeRateOfPlayerEachSeason[player][season] = Number( (strikeRate[player][season].runs / strikeRate[player][season].balls *100).toFixed(2));
            }
        }
    }
    return strikeRateOfPlayerEachSeason;
}

module.exports = strikeRateOfPlayer;