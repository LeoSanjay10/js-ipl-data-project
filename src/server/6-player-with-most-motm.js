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

function strikeRateOfBatsman(matches, deliveries) {
    const matchSeasons = matches.reduce((matchSeasons, match) => {
        matchSeasons[match.id] = match.season;
        return matchSeasons;
    }, {});

    let strikeRates = deliveries.reduce((strikeRates, delivery) => {
        const id = delivery.match_id;
        const player = delivery.batsman;
        const runs = Number(delivery.batsman_runs);
        const season = matchSeasons[id];
        if (!strikeRates[player]) strikeRates[player] = {};
        if (!strikeRates[player][season]) strikeRates[player][season] = [0, 0];
        strikeRates[player][season][0] += runs;
        strikeRates[player][season][1]++;
        return strikeRates;
    }, {});

    strikeRates = Object.entries(strikeRates).reduce((strikeRates, [batsman, years]) => {
        const yearAndStrikerate = Object.entries(years).reduce((yearAndStrikeRate, [year, [runs, balls]]) => {
            const strikeRate = (runs / balls) * 100;
            yearAndStrikeRate[year] = strikeRate;
            return yearAndStrikeRate;
        }, {});
        strikeRates[batsman] = yearAndStrikerate;
        return strikeRates;
    }, {});

    strikeRates = JSON.stringify(strikeRates, null, 2);
    return strikeRates;
}

function strikeRateOfBatsman(matches, deliveries) {
    const matchSeasons = matches.reduce((matchSeasons, match) => {
        matchSeasons[match.id] = match.season;
        return matchSeasons;
    }, {});

    let strikeRates = deliveries.reduce((strikeRates, delivery) => {
        const id = delivery.match_id;
        const player = delivery.batsman;
        const runs = Number(delivery.batsman_runs);
        const season = matchSeasons[id];
        if (!strikeRates[player]) strikeRates[player] = {};
        if (!strikeRates[player][season]) strikeRates[player][season] = [0, 0];
        strikeRates[player][season][0] += runs;
        strikeRates[player][season][1]++;
        return strikeRates;
    }, {});

    strikeRates = Object.entries(strikeRates).reduce((strikeRates, [batsman, years]) => {
        const yearAndStrikerate = Object.entries(years).reduce((yearAndStrikeRate, [year, [runs, balls]]) => {
            const strikeRate = (runs / balls) * 100;
            yearAndStrikeRate[year] = strikeRate;
            return yearAndStrikeRate;
        }, {});
        strikeRates[batsman] = yearAndStrikerate;
        return strikeRates;
    }, {});

    strikeRates = JSON.stringify(strikeRates, null, 2);
    return strikeRates;
}

module.exports = playerWithMostMotm;