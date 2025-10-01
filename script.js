//Champions
function clubGenerator() {
    var footballClubs = ['Arsenal', 'Aston Villa', 'Bournemouth', 'Brentford', 'Brighton', 'Burnley', 'Chelsea', 'Crystal Palace', 'Everton', 'Fulham', 'Leeds United', 'Liverpool', 'Manchester City', 'Manchester United', 'Newcastle United', 'Nottingham Forest', 'Sunderland', 'Tottenham Hotspur', 'West Ham United', 'Wolverhampton Wanderers'];
    
    var random = footballClubs[Math.floor(Math.random() * footballClubs.length)];
    document.getElementById("message").innerHTML=random;
  }

  //Relegation
  function clubGeneratorRelegation() {
    var footballClubs = ['Arsenal', 'Aston Villa', 'Bournemouth', 'Brentford', 'Brighton', 'Burnley', 'Chelsea', 'Crystal Palace', 'Everton', 'Fulham', 'Leeds United', 'Liverpool', 'Manchester City', 'Manchester United', 'Newcastle United', 'Nottingham Forest', 'Sunderland', 'Tottenham Hotspur', 'West Ham United', 'Wolverhampton Wanderers'];
    
    var random = footballClubs[Math.floor(Math.random() * footballClubs.length)];
    document.getElementById("messageOfRelegation").innerHTML=random;
  }


    //Game of the Season
    function clubGeneratorGots() {
    var footballClubs = ['Arsenal', 'Aston Villa', 'Bournemouth', 'Brentford', 'Brighton', 'Burnley', 'Chelsea', 'Crystal Palace', 'Everton', 'Fulham', 'Leeds United', 'Liverpool', 'Manchester City', 'Manchester United', 'Newcastle United', 'Nottingham Forest', 'Sunderland', 'Tottenham Hotspur', 'West Ham United', 'Wolverhampton Wanderers'];
    
    var random = footballClubs[Math.floor(Math.random() * footballClubs.length)] + " " +  "VS"  + " " + footballClubs[Math.floor(Math.random() * footballClubs.length)];
    document.getElementById("messageGots").innerHTML=random;
    


    /*if (messageOfRelegation < message) {
        prompt = "The same team can't be champions and get relegated!! Click again";
    }*/

    /*if (hour < 18) {
  greeting = "Good day";
} else {
  greeting = "Good evening";
}*/

  }

  