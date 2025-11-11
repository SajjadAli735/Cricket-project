var leagues = [["PSL"], ["BBL"], ["IPL"]];

var teams = [
  [
    "🦁 Lahore Qalandars",
    "🐆 Karachi Kings",
    "🐅 Multan Sultans",
    "🦅 Islamabad United",
    "🐎 Peshawar Zalmi",
    "🐉 Quetta Gladiators",
  ],
  [
    "🟣 Sydney Sixers",
    "🔵 Sydney Thunder",
    "🟠 Perth Scorchers",
    "🔴 Melbourne Renegades",
    "🔵 Melbourne Stars",
    "🟡 Brisbane Heat",
    "🟣 Hobart Hurricanes",
    "🔵 Adelaide Strikers",
  ],
  [
    "🟠 Chennai Super Kings (CSK)",
    "🟡 Mumbai Indians (MI)",
    "🔴 Royal Challengers Bengaluru (RCB)",
    "🟣 Kolkata Knight Riders (KKR)",
    "🟢 Rajasthan Royals (RR)",
    "🟠 Sunrisers Hyderabad (SRH)",
    "🔵 Delhi Capitals (DC)",
    "🟢 Lucknow Super Giants (LSG)",
    "🟡 Gujarat Titans (GT)",
    "Punjab Kings (PBKS)",
  ],
];

var teamImage = [
  [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTR7354sHu0SAsn_weBJkABSwTg_Vm1CcQH-w&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTg0MQ5pXSn76dmmipC4IAJDCBZv-isV2uEwQ&s",
    "https://upload.wikimedia.org/wikipedia/en/7/7f/MultanSultans.png",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7YDr8TLwiSwGFeQ1lilHuMvW8Inn6D5Mbdg&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRB7WIxmTAPaTVFmFxNbcWlDokzb3EFFNXH5g&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbsqYHrQlmcg_tzbOIt981PBJb4moM9ASpSg&s",
  ],
  [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2RorXePcT_b10dBe9tyBFZQGatA0H6gk1JA&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRq84POhpj9qBmh1hsc-VzMpD-N0NZEpJKjLQ&s",
    "https://upload.wikimedia.org/wikipedia/en/8/86/Perth_Scorchers.png",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR__YUtyK5S08nm5eAGjJ-L4n9EzPLqgjPqOw&s",
    "https://upload.wikimedia.org/wikipedia/en/7/73/WBBL05CapLogoRenegades.svg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBxXmyuFvXh0fTBG0E3SX1w4w6FNY47UAZUw&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi3lfftuE8leuSw7n6MpRLiaw4NCOF6UomCQ&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeLBxtZdBnnfqw4hPfomrVUxV_uGCFmJYGyw&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMLVdEyw9KV91-xgMKIwDP8awfpS1ZscwFHA&s",
  ],
  [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOhpcC_iOqBmQbf81xS224SMeSprzJLXgWZA&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZEhUgtM7VWb7uhYmKd-tq33LI8yP6Oh334A&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQt-vofGnsWA5UkM0donRf23Ps_dkc5gvUJFg&s",
    "https://i.pinimg.com/736x/13/68/3c/13683c135faf798e8b30954673c3b100.jpg",
    "https://1000logos.net/wp-content/uploads/2024/03/Rajasthan-Royals-Logo-2008.png",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHeQfqoUMG5Ryuxm87Aoi82Ah8DVG7BE6nOA&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmFo-Q6SN28GVxfZAgpGGY_YC9nCDPYCAtYQ&s",
    "https://static.toiimg.com/thumb/msid-89248103,width-1070,height-580,imgsize-29332,resizemode-75,overlay-toi_sw,pt-32,y_pad-40/photo.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWhreDVsq4o-ya8yLlub7RNxqEbkAl0JrWNg&s",
    "https://c8.alamy.com/comp/2T6TH7Y/punjab-kings-logo-white-style-indian-professional-cricket-club-vector-illustration-abstract-editable-image-2T6TH7Y.jpg",
  ],
];

var teamCaptains = [
  [
    "Shaheen Shah Afridi",
    "David Warner",
    "Muhammed Rizwan",
    "Shadab Khan",
    "Babar Azam",
    "Sarfraz Ahmed",
  ],
  [
    "Moises Henriques",
    "David Warner",
    "Ashton Turner",
    "Will Sutherland",
    "Marcus Stoinis",
    "Usman Khawaja",
    "Nathan Ellis",
    "Matthew Short",
  ],
  [
    "Ruturaj Gaikwad",
    "Hardik Pandeya",
    "Faf Du Plessis",
    "Shreyas Iyer",
    "Sanju Samson",
    "Pet Cummins",
    "Rishabh Pant",
    "KL Rahul",
    "Shubman Gill",
    "Shikhar Dhawan",
  ],
];

document.writeln("<div class ='container'>");
for (var m = 0; m < leagues.length; m++) {
  document.writeln(`<div class='row mt-5 mb-5'> 
    <h1 style='font-size:3.5rem;'>${leagues[m]} Teams</h1>`);
  for (var n = 0; n < teams[m].length; n++) {
    document.writeln(`
      <div class='col col-xl-4 col-lg-4 col-md-6 col-sm-6 col-12 p-2'>
      <div class='card' style='width:18rem;'>
       <img src="${teamImage[m][n]}" class="card-img-top" alt"team Logo">
       <div class="card-body">
       <h5 class= "card-title one">Teams</h5>
       <h5 class= "card-title o">${teams[m][n]}</h5>
       <h5 class= "card-title two">Captains </h5>
       <h5 class= "card-title t">${teamCaptains[m][n]}</h5>
       </div>
       </div>
       </div>
        `);
  }
}
document.writeln("</div>");
