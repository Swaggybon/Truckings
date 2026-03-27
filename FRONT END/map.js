let map;
let trucks = [];

function initMap() {
    const center = { lat: 14.5995, lng: 120.9842 }; // Manila

    map = new google.maps.Map(document.getElementById("map"), {
        zoom: 12,
        center: center,
    });

    // Create trucks
    for (let i = 0; i < 3; i++) {
        let marker = new google.maps.Marker({
            position: {
                lat: center.lat + (Math.random() - 0.3) * 0.1,
                lng: center.lng + (Math.random() - 0.4) * 0.1
            },
            map: map,
            title: "Truck " + (i + 1),
            icon: "https://maps.google.com/mapfiles/kml/shapes/truck.png"
        });

        trucks.push(marker);
    }

    moveTrucks();
}

function moveTrucks() {
    setInterval(() => {
        trucks.forEach(truck => {
            let pos = truck.getPosition();

            let newLat = pos.lat() + (Math.random() - 0.3) * 0.01;
            let newLng = pos.lng() + (Math.random() - 0.4) * 0.01;

            truck.setPosition({ lat: newLat, lng: newLng });
        });
    }, 2000);
}