// Find the highest number of times one player has been dismissed by another player

function highestNoofTimesDismissals(deliveries){
    let dismissals={};
    for(let delivery of deliveries){
        let batsman = delivery.batsman;
        let bowler = delivery.bowler;
        let playerDismissed=delivery.player_dismissed;
        let dismissalKind = delivery.dismissal_kind;
        if(playerDismissed && dismissalKind!='run out'){
            let key = batsman + ' - ' + bowler;
            if(!dismissals[key]){
                dismissals[key] = 0;
            }
            dismissals[key]++;
        }
    }
    let max=0;
    let highestNoOfDismissals;
    for(let key in dismissals){
        if(dismissals[key] > max){
            highestNoOfDismissals = key;
            max = dismissals[key];
        }
    }
    return highestNoOfDismissals;
}

module.exports = highestNoofTimesDismissals;