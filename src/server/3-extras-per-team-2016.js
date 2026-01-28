// Extra runs conceded per team in the year 2016

const extrasPerTeam2016 = (matches,deliverires) => {
    const matchIds2016 = matches.reduce( (acc,match) =>{
        if(match.season == 2016){
            acc[match.id] = true;
        }
        return acc;
    },{});

    const runsConcededPerTeam = deliverires.reduce( (acc,delivery) => {
        let matchId = delivery.match_id;
        let bowlingTeam = delivery.bowling_team;
        let extraRuns = Number(delivery.extra_runs);
        if(matchIds2016[matchId]){
            if(!acc[bowlingTeam]){
                acc[bowlingTeam] = 0;
            }
            acc[bowlingTeam] += extraRuns;
        }
        return acc;
    },{});
    return runsConcededPerTeam;
}
module.exports =extrasPerTeam2016;