let comparisonChart;
let selectedMarkers = [];
const countryData = {



    India: {
        army: 1455550,
        landArmy: 1237000,
        navy: 67000,
        airforce: 140000,
        nuclear: 180
    },

    China: {
        army: 2035000,
        landArmy: 1040000,
        navy: 380000,
        airforce: 395000,
        nuclear: 600
    },

    Russia: {
        army: 1320000,
        landArmy: 550000,
        navy: 150000,
        airforce: 165000,
        nuclear: 5459
    },

    Japan: {
        army: 247000,
        landArmy: 150000,
        navy: 45000,
        airforce: 50000,
        nuclear: 0
    },

    Pakistan: {
        army: 654000,
        landArmy: 560000,
        navy: 30000,
        airforce: 70000,
        nuclear: 170
    },

    Bangladesh: {
        army: 160000,
        landArmy: 135000,
        navy: 25000,
        airforce: 14000,
        nuclear: 0
    },

    "Sri Lanka": {
        army: 135000,
        landArmy: 110000,
        navy: 15000,
        airforce: 3000,
        nuclear: 0
    },

    Afghanistan: {
        army: 0,
        landArmy: 0,
        navy: 0,
        airforce: 0,
        nuclear: 0
    },

    Nepal: {
        army: 95000,
        landArmy: 95000,
        navy: 0,
        airforce: 0,
        nuclear: 0
    },

    "Saudi Arabia": {
        army: 75000,
        landArmy: 75000,
        navy: 15000,
        airforce: 20000,
        nuclear: 0
    },

    "United Arab Emirates": {
        army: 65000,
        landArmy: 44000,
        navy: 12000,
        airforce: 12000,
        nuclear: 0
    },

    Indonesia: {
        army: 300000,
        landArmy: 230000,
        navy: 65000,
        airforce: 30000,
        nuclear: 0
    },

    Thailand: {
        army: 360000,
        landArmy: 245000,
        navy: 70000,
        airforce: 46000,
        nuclear: 0
    },

    Malaysia: {
        army: 80000,
        landArmy: 60000,
        navy: 15000,
        airforce: 12000,
        nuclear: 0
    },

    Singapore: {
        army: 51000,
        landArmy: 45000,
        navy: 5000,
        airforce: 13000,
        nuclear: 0
    },

    "South Korea": {
        army: 450000,
        landArmy: 365000,
        navy: 70000,
        airforce: 65000,
        nuclear: 0
    },

    "North Korea": {
        army: 1280000,
        landArmy: 950000,
        navy: 60000,
        airforce: 92000,
        nuclear: 50
    },

    Israel: {
        army: 170000,
        landArmy: 126000,
        navy: 10000,
        airforce: 34000,
        nuclear: 90
    },

    Nigeria: {
        army: 80000,
        landArmy: 80000,
        navy: 20000,
        airforce: 15000,
        nuclear: 0
    },

    Egypt: {
        army: 440000,
        landArmy: 310000,
        navy: 18000,
        airforce: 30000,
        nuclear: 0
    },

    "South Africa": {
        army: 78000,
        landArmy: 40000,
        navy: 7000,
        airforce: 10000,
        nuclear: 0
    },

    Kenya: {
        army: 24000,
        landArmy: 24000,
        navy: 3000,
        airforce: 2500,
        nuclear: 0
    },

    Ethiopia: {
        army: 150000,
        landArmy: 150000,
        navy: 0,
        airforce: 5000,
        nuclear: 0
    },

    Germany: {
        army: 180000,
        landArmy: 60000,
        navy: 16000,
        airforce: 27000,
        nuclear: 0
    },

    France: {
        army: 205000,
        landArmy: 115000,
        navy: 35000,
        airforce: 40000,
        nuclear: 290
    },

    "United Kingdom": {
        army: 145000,
        landArmy: 76000,
        navy: 30000,
        airforce: 33000,
        nuclear: 225
    },

    Italy: {
        army: 178000,
        landArmy: 95000,
        navy: 30000,
        airforce: 43000,
        nuclear: 0
    },

    Spain: {
        army: 120000,
        landArmy: 77000,
        navy: 20000,
        airforce: 22000,
        nuclear: 0
    },

    "United States": {
        army: 1328000,
        landArmy: 450000,
        navy: 340000,
        airforce: 325000,
        nuclear: 5177
    },

    Canada: {
        army: 23000,
        landArmy: 23000,
        navy: 12000,
        airforce: 14000,
        nuclear: 0
    },

    Mexico: {
        army: 277000,
        landArmy: 277000,
        navy: 75000,
        airforce: 11000,
        nuclear: 0
    },

    Brazil: {
        army: 360000,
        landArmy: 215000,
        navy: 80000,
        airforce: 70000,
        nuclear: 0
    },

    Argentina: {
        army: 75000,
        landArmy: 42000,
        navy: 18000,
        airforce: 14000,
        nuclear: 0
    },

    Chile: {
        army: 40000,
        landArmy: 37000,
        navy: 20000,
        airforce: 12000,
        nuclear: 0
    },

    Australia: {
        army: 30000,
        landArmy: 30000,
        navy: 16000,
        airforce: 14000,
        nuclear: 0
    },

    "New Zealand": {
        army: 4000,
        landArmy: 4000,
        navy: 2000,
        airforce: 2500,
        nuclear: 0
    },

    "Vatican City": {
        army: 0,
        landArmy: 0,
        navy: 0,
        airforce: 0,
        nuclear: 0
    },

    Palestine: {
        army: 0,
        landArmy: 0,
        navy: 0,
        airforce: 0,
        nuclear: 0
    }

};



const country1 = document.getElementById("Country1");
const country2 = document.getElementById("Country2");

 const distanceResult = document.getElementById("distanceResult");
const compareBtn = document.getElementById("compareBtn");


const c1Name = document.getElementById("c1Name");
const c1Army = document.getElementById("c1Army");
const c1LandArmy = document.getElementById("c1LandArmy");
const c1Navy = document.getElementById("c1Navy");
const c1Airforce = document.getElementById("c1Airforce");
const c1Nuclear = document.getElementById("c1Nuclear");
const country1Card = document.getElementById("country1Card");

const c2Name = document.getElementById("c2Name");
const c2Army = document.getElementById("c2Army");
const c2LandArmy = document.getElementById("c2LandArmy");
const c2Navy = document.getElementById("c2Navy");
const c2Airforce = document.getElementById("c2Airforce");
const c2Nuclear = document.getElementById("c2Nuclear");
const country2Card = document.getElementById("country2Card");

compareBtn.addEventListener("click", function () {

    const selectedCountry1 = country1.value;
    const selectedCountry2 = country2.value;


    if (selectedCountry1 === "" || selectedCountry2 === "") {
        alert("Please select both countries");
        return;
    }


    if (selectedCountry1 === selectedCountry2) {
        alert("Please select two different countries");
        return;
    }


    const data1 = countryData[selectedCountry1];
    const data2 = countryData[selectedCountry2];


    c1Name.textContent = selectedCountry1;

    c1Army.textContent = data1.army;
    c1LandArmy.textContent = data1.landArmy;
    c1Navy.textContent = data1.navy;
    c1Airforce.textContent = data1.airforce;
    c1Nuclear.textContent = data1.nuclear;


    c2Name.textContent = selectedCountry2;

    c2Army.textContent = data2.army;
    c2LandArmy.textContent = data2.landArmy;
    c2Navy.textContent = data2.navy;
    c2Airforce.textContent = data2.airforce;
    c2Nuclear.textContent = data2.nuclear;

    // Remove previous selected country highlights
    selectedMarkers.forEach(marker => {
        map.removeLayer(marker);
    });

    selectedMarkers = [];


    // Country 1 Highlight
    const marker1 = L.circleMarker(countryCoordinates[selectedCountry1], {
        radius: 15,
        color: "red",
        fillColor: "yellow",
        fillOpacity: 0.8,
        weight: 4
    })
        .addTo(map)
        .bindTooltip(selectedCountry1, {
            permanent: true
        });

    // Country 2 Highlight
    const marker2 = L.circleMarker(countryCoordinates[selectedCountry2], {
        radius: 15,
        color: "blue",
        fillColor: "cyan",
        fillOpacity: 0.8,
        weight: 4
    })
        .addTo(map)
        .bindTooltip(selectedCountry2, {
            permanent: true
        });

     const coord1 = countryCoordinates[selectedCountry1];
const coord2 = countryCoordinates[selectedCountry2];

const distance = calculateDistance(
    coord1[0],
    coord1[1],
    coord2[0],
    coord2[1]
);

distanceResult.textContent =
`${selectedCountry1} ↔ ${selectedCountry2} : ${distance} km`;
    // Store markers
    selectedMarkers.push(marker1);
    selectedMarkers.push(marker2);

    const bounds = L.latLngBounds([
        countryCoordinates[selectedCountry1],
        countryCoordinates[selectedCountry2]
    ]);

    map.fitBounds(bounds, {
        padding: [50, 50]
    });

    // Comparison Graph
    // ==========================

    const ctx = document.getElementById("comparisonChart");
   

    if (comparisonChart) {
        comparisonChart.destroy();
    }

    comparisonChart = new Chart(ctx, {

        type: "bar",



        data: {

            labels: [
                "Army",
                "Land Army",
                "Navy",
                "Airforce",
                "Nuclear"
            ],

            datasets: [

                {
                    label: selectedCountry1,

                    data: [
                        data1.army,
                        data1.landArmy,
                        data1.navy,
                        data1.airforce,
                        data1.nuclear
                    ]
                },

                {
                    label: selectedCountry2,

                    data: [
                        data2.army,
                        data2.landArmy,
                        data2.navy,
                        data2.airforce,
                        data2.nuclear
                    ]
                }

            ]

        },

        options: {

            responsive: true,

            scales: {

                y: {
                    beginAtZero: true
                }

            }

        }

    });



    country1Card.style.backgroundImage =
        `url(${countryFlags[selectedCountry1]})`;

    country2Card.style.backgroundImage =
        `url(${countryFlags[selectedCountry2]})`;
});



const countryFlags = {

    India: "https://flagcdn.com/w640/in.png",

    China: "https://flagcdn.com/w640/cn.png",

    Russia: "https://flagcdn.com/w640/ru.png",

    Japan: "https://flagcdn.com/w640/jp.png",

    Pakistan: "https://flagcdn.com/w640/pk.png",

    Bangladesh: "https://flagcdn.com/w640/bd.png",

    "Sri Lanka": "https://flagcdn.com/w640/lk.png",

    Afghanistan: "https://flagcdn.com/w640/af.png",

    Nepal: "https://flagcdn.com/w640/np.png",

    "Saudi Arabia": "https://flagcdn.com/w640/sa.png",

    "United Arab Emirates": "https://flagcdn.com/w640/ae.png",

    Indonesia: "https://flagcdn.com/w640/id.png",

    Thailand: "https://flagcdn.com/w640/th.png",

    Malaysia: "https://flagcdn.com/w640/my.png",

    Singapore: "https://flagcdn.com/w640/sg.png",

    "South Korea": "https://flagcdn.com/w640/kr.png",

    "North Korea": "https://flagcdn.com/w640/kp.png",

    Israel: "https://flagcdn.com/w640/il.png",

    Nigeria: "https://flagcdn.com/w640/ng.png",

    Egypt: "https://flagcdn.com/w640/eg.png",

    "South Africa": "https://flagcdn.com/w640/za.png",

    Kenya: "https://flagcdn.com/w640/ke.png",

    Ethiopia: "https://flagcdn.com/w640/et.png",

    Germany: "https://flagcdn.com/w640/de.png",

    France: "https://flagcdn.com/w640/fr.png",

    "United Kingdom": "https://flagcdn.com/w640/gb.png",

    Italy: "https://flagcdn.com/w640/it.png",

    Spain: "https://flagcdn.com/w640/es.png",

    "United States": "https://flagcdn.com/w640/us.png",

    Canada: "https://flagcdn.com/w640/ca.png",

    Mexico: "https://flagcdn.com/w640/mx.png",

    Brazil: "https://flagcdn.com/w640/br.png",

    Argentina: "https://flagcdn.com/w640/ar.png",

    Chile: "https://flagcdn.com/w640/cl.png",

    Australia: "https://flagcdn.com/w640/au.png",

    "New Zealand": "https://flagcdn.com/w640/nz.png",

    "Vatican City": "https://flagcdn.com/w640/va.png",

    Palestine: "https://flagcdn.com/w640/ps.png"

};



const countryCoordinates = {

    India: [20.5937, 78.9629],
    China: [35.8617, 104.1954],
    Russia: [61.5240, 105.3188],
    Japan: [36.2048, 138.2529],
    Pakistan: [30.3753, 69.3451],
    Bangladesh: [23.6850, 90.3563],
    "Sri Lanka": [7.8731, 80.7718],
    Afghanistan: [33.9391, 67.7100],
    Nepal: [28.3949, 84.1240],

    "Saudi Arabia": [23.8859, 45.0792],
    "United Arab Emirates": [23.4241, 53.8478],
    Indonesia: [-0.7893, 113.9213],
    Thailand: [15.8700, 100.9925],
    Malaysia: [4.2105, 101.9758],
    Singapore: [1.3521, 103.8198],

    "South Korea": [35.9078, 127.7669],
    "North Korea": [40.3399, 127.5101],
    Israel: [31.0461, 34.8516],

    Nigeria: [9.0820, 8.6753],
    Egypt: [26.8206, 30.8025],
    "South Africa": [-30.5595, 22.9375],
    Kenya: [-0.0236, 37.9062],
    Ethiopia: [9.1450, 40.4897],

    Germany: [51.1657, 10.4515],
    France: [46.2276, 2.2137],
    "United Kingdom": [55.3781, -3.4360],
    Italy: [41.8719, 12.5674],
    Spain: [40.4637, -3.7492],

    "United States": [37.0902, -95.7129],
    Canada: [56.1304, -106.3468],
    Mexico: [23.6345, -102.5528],

    Brazil: [-14.2350, -51.9253],
    Argentina: [-38.4161, -63.6167],
    Chile: [-35.6751, -71.5430],

    Australia: [-25.2744, 133.7751],
    "New Zealand": [-40.9006, 174.8860],

    "Vatican City": [41.9029, 12.4534],
    Palestine: [31.9522, 35.2332]
};
function calculateDistance(lat1, lon1, lat2, lon2) {

    const R = 6371;

    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;

    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) *
        Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return Math.round(R * c);
}


// World Map
const map = L.map("mapContainer").setView([20, 0], 2);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);


