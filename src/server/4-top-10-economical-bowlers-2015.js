// Top 10 economical bowlers in the year 2015

const topTenEconomicalBowlers2015 = (matches, deliveries) =>{
    const matchIds2015 = matches.filter(match => match.season == 2015).map(match => match.id);
    const economyOfBowlers2015 = deliveries.filter(delivery => matchIds2015.includes(delivery.match_id)).reduce((acc, delivery) => {
        let bowler = delivery.bowler;
        if(!acc[bowler]){
            acc[bowler]={};
        }
        if(!acc[bowler].runs){
            acc[bowler].runs = 0;
        }
        if(!acc[bowler].balls){
            acc[bowler].balls = 0;
        }
        acc[bowler].runs += delivery.total_runs - delivery.bye_runs - delivery.legbye_runs;
        acc[bowler].balls++
        return acc;
    },{});
    const economy = Object.entries(economyOfBowlers2015).reduce((acc, [bowler,data]) =>{
        acc.push({
            bowler,
            econ  : (data.runs/data.balls)*6
        })
        return acc;
    },[]).sort((a,b) => a.econ - b.econ).slice(0,10);
    return economy;
}
module.exports = topTenEconomicalBowlers2015;