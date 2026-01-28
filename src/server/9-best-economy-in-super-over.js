// Find the bowler with the best economy in super overs

const bestEconomyInSuperOvers = (deliveries) =>{
    const economy = deliveries.reduce((acc , delivery) => {
        let bowler=delivery.bowler;
        let isSuperOver = Number(delivery.is_super_over);
        let totalRuns = Number(delivery.total_runs);
        let byes = Number(delivery.legbye_runs) + Number(delivery.bye_runs);
        if(isSuperOver){
            if(!acc[bowler])    acc[bowler] = {};
            if(!acc[bowler].runs)   acc[bowler].runs=0;
            if(!acc[bowler].balls)   acc[bowler].balls=0;
            acc[bowler].runs += totalRuns - byes;
            acc[bowler].balls++;
        }
        return acc;
    },{})
    const result = Object.entries(economy).reduce((acc, [bowler , data]) => {
        let econ = (data.runs / data.balls)*6;
        if(econ < acc[0]){
            acc[0] = econ;
            acc[1] = bowler;
        }
        return acc;
    },[Infinity , ''])
    return result[1];
}

module.exports = bestEconomyInSuperOvers;