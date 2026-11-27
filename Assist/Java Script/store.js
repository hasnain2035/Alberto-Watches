function getLocation() {

    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(
            function(position) {

                let lat = position.coords.latitude;
                let lon = position.coords.longitude;

                window.open(
                    `https://www.google.com/maps?q=${lat},${lon}`,
                    "_blank"
                );

            },
            function() {
                alert("Location access was not allowed.");
            }
        );

    } else {
        alert("Geolocation is not supported.");
    }
}
