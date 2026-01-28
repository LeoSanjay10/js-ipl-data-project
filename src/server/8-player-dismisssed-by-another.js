// Find the highest number of times one player has been dismissed by another player

const highestNoofTimesDismissals = (deliveries) => {
    const dismissals = deliveries.reduce((acc,delivery) => {
        let batsman = delivery.batsman;
        let bowler = delivery.bowler;
        let playerDismissed = delivery.player_dismissed;
        let dismissalKind = delivery.dismissal_kind;
        if(playerDismissed && dismissalKind!= 'run out'){
            let key = batsman + ' - ' + bowler;
            if(!acc[key])   acc[key]=0;
            acc[key]++;
        }
        return acc;
    },{})
    const highestNoOfDismissals = Object.entries(dismissals).reduce((acc , [key , dismissal]) => {
        if(dismissal > acc[1]){
            acc[1] = dismissal;
            acc[0] = key;
        }
        return acc;
    },['' , 0])
    return highestNoOfDismissals;
}

module.exports = highestNoofTimesDismissals;