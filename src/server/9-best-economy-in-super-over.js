// Find the bowler with the best economy in super overs

function bestEconomyInSuperOvers(deliveries){
    let economy = {};
    for(let delivery of deliveries){
        let bowler = delivery.bowler;
        let isSuperOver = Number(delivery.is_super_over);
        let totalRuns = delivery.total_runs;
        let byes = Number(delivery.legbye_runs) + Number(delivery.bye_runs);
        if(isSuperOver === 1){
            if(!economy[bowler]){
                economy[bowler] = {};
            }
            if(!economy[bowler].runs)   economy[bowler].runs = 0;
            if(!economy[bowler].balls)  economy[bowler].balls =0;
            economy[bowler].runs += Number(totalRuns) - byes;
            economy[bowler].balls ++;
        }
    }
    let min = Infinity;
    let result = '';
    for(let bowler in economy){
        let econ = (economy[bowler].runs / economy[bowler].balls)*6;
        if(econ < min){
            min = econ;
            result = bowler + ` Economy: ${econ}`;
        }
    }
    return result;
}

module.exports = bestEconomyInSuperOvers;