const matchesPerYear = (matches) => {
    const noOfMatchesPerYear = matches.reduce((acc,match) => {
        if(!acc[match.season]){
            acc[match.season]=0;
        }
        acc[match.season]++;
        return acc;
    },{});
    return noOfMatchesPerYear;
}

module.exports = matchesPerYear;