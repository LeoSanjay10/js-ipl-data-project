function matchesPerYear(matches){
    let noOfMatchesPerYear={};
    for(let match of matches){
        if(noOfMatchesPerYear[match.season]){
            noOfMatchesPerYear[match.season]++;
        }
        else{
            noOfMatchesPerYear[match.season]=1;
        }
    }
    return noOfMatchesPerYear;
}

module.exports = matchesPerYear;