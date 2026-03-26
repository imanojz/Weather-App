$(document).ready(function () {

    $(".btn").on("click", function () {
        let City = $("#cityName").val();
        $("#cityName").val("");

        if (!City) {
            alert("Please, fill filleds...");
            return false;
        }
        else {
            let url = `https://api.weatherapi.com/v1/current.json?key=e967cb42fc9c42d8b6460942251101&q=${City}`;
            $.get(url, function (data) {
                console.log(data);
                $(".temperature").html(`${data.current.temp_c}&deg;C`);
                $(".condition").text(data.location.name);
            });
        }
    });
});