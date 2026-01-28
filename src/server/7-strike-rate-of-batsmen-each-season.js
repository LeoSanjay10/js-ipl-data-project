// Find the strike rate of a batsman for each season

function strikeRateOfPlayer(matches, deliveries) {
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
    return strikeRates;
}

module.exports = strikeRateOfPlayer;