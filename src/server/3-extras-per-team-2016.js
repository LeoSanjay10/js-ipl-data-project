// Extra runs conceded per team in the year 2016

function extrasPerTeam2016(matches,deliveries){
    let matchIds2016={};
    for(let match of matches){
        if(match.season == 2016){
            matchIds2016[match.id]=true;
        }
    }
    let runsConcededPerTeam={};
    for(let delivery of deliveries){
        if(matchIds2016[delivery.match_id]){
            if(!runsConcededPerTeam[delivery.bowling_team]){
                runsConcededPerTeam[delivery.bowling_team] = 0;
            }
            runsConcededPerTeam[delivery.bowling_team] += Number(delivery.extra_runs);
        }
    }
    return runsConcededPerTeam;
}

module.exports =extrasPerTeam2016;