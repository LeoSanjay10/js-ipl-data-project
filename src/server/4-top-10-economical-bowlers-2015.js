// Top 10 economical bowlers in the year 2015

function topTenEconomicalBowlers2015(matches, deliveries){
    let matchIds2015={};
    for(let match of matches){
        if(match.season == 2015){
            matchIds2015[match.id]=true;
        }
    }
    let economyOfBowlers2015 = {};
    for(let delivery of deliveries){
        if(matchIds2015[delivery.match_id]){
            if(!economyOfBowlers2015[delivery.bowler]){
                economyOfBowlers2015[delivery.bowler] = {};
            }
            if(!economyOfBowlers2015[delivery.bowler].runs){
                economyOfBowlers2015[delivery.bowler].runs = 0 ;
            }
            if(!economyOfBowlers2015[delivery.bowler].balls){
                economyOfBowlers2015[delivery.bowler].balls = 0 ;
            }
            economyOfBowlers2015[delivery.bowler].runs+=delivery.total_runs - delivery.bye_runs - delivery.legbye_runs;
            economyOfBowlers2015[delivery.bowler].balls++;
        }
    }
    for(let bowler in economyOfBowlers2015){
        if(!economyOfBowlers2015[bowler].economy)  economyOfBowlers2015[bowler].economy=0;  
        economyOfBowlers2015[bowler].economy = (economyOfBowlers2015[bowler].runs/economyOfBowlers2015[bowler].balls)*6;
    }
    let economy = [];
    for(let bowler in economyOfBowlers2015){
        economy.push({
            bowler,
            economy : economyOfBowlers2015[bowler].economy
        });
    }
    economy.sort((a,b) => a.economy - b.economy);
    return economy.slice(0,10);
}

module.exports = topTenEconomicalBowlers2015;