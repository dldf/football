let demo = document.getElementById("leaderboard"); // reference the HTML
let data = "./football.json";

// async function getTeams() {
//     let response = await fetch(data);
//     // let textresponse = await response.text();
//     // demo.innerHTML = textresponse;
//     let jsonDoc = await response.json();
//     demo.innerHTML = fillTable(jsonDoc);
// }
// getTeams();

// fetch(data).then((response) => {
//     let jsonDoc = response.json();
//     console.log(jsonDoc);
//     demo.innerHTML = fillTable(jsonDoc);
// });

fetch(data)
      .then(response => {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.json();
      })
      .then(data => {
        return fillTable(data);;
      })
      .then(table => {
        demo.innerHTML = table;
      })
      .catch( 
        demo.innerHTML = "Ran into a problem."
      ) 


let filterResult = document.getElementById("filterResult");

function filterSchool(str) {
    if (str.length == 0) {
        filterResult.innerHTML = "";
        return;
    }
    (async () => {
        const response = await fetch("./football_filter.php?q=" + str);
        const filtered = await response.text();
        filterResult.innerHTML = filtered;
    })();
}

function fillTable(jdoc) {
    console.log(jdoc);
    let table = "";
    for (let i = 0; i < jdoc.bigsky.length; i++) {
        table += "<tr><td>" + jdoc.bigsky[i].name +
            "</td><td>" + jdoc.bigsky[i].school +
            "</td><td><img src='" + jdoc.bigsky[i].logo + "' alt='" + jdoc.bigsky[i].logo_alt + "'></td></tr>";
    }
    return table;
}