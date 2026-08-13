// Demo donor data
// Use only dummy/test information for college project.

let donors = [

    {
        name: "Rahul Kumar",
        blood: "O+",
        location: "Rajahmundry",
        phone: "9000000001"
    },

    {
        name: "Priya Sharma",
        blood: "A+",
        location: "Visakhapatnam",
        phone: "9000000002"
    },

    {
        name: "Arjun Reddy",
        blood: "B+",
        location: "Vijayawada",
        phone: "9000000003"
    },

    {
        name: "Keerthi",
        blood: "O-",
        location: "Rajahmundry",
        phone: "9000000004"
    },

    {
        name: "Sai Kumar",
        blood: "AB+",
        location: "Kakinada",
        phone: "9000000005"
    },

    {
        name: "Anjali",
        blood: "B-",
        location: "Hyderabad",
        phone: "9000000006"
    }

];


// Display donors

function displayDonors(list) {

    const donorList =
        document.getElementById("donorList");

    donorList.innerHTML = "";

    if (list.length === 0) {

        donorList.innerHTML = `
            <h3>No donors found 😔</h3>
        `;

        return;
    }


    list.forEach(donor => {

        donorList.innerHTML += `

            <div class="donor-card">

                <div class="blood">
                    ${donor.blood}
                </div>

                <h3>${donor.name}</h3>

                <p>
                    🩸 Blood Group:
                    <b>${donor.blood}</b>
                </p>

                <p>
                    📍 ${donor.location}
                </p>

                <p>
                    📞 ${donor.phone}
                </p>

                <a
                    class="call-btn"
                    href="tel:${donor.phone}"
                >
                    📞 Contact
                </a>

            </div>

        `;

    });
}


// Search donors

function searchDonors() {

    const blood =
        document.getElementById("bloodGroup")
        .value;

    const location =
        document.getElementById("location")
        .value
        .toLowerCase()
        .trim();


    const result = donors.filter(donor => {

        const bloodMatch =
            blood === "" ||
            donor.blood === blood;

        const locationMatch =
            location === "" ||
            donor.location
                .toLowerCase()
                .includes(location);

        return bloodMatch && locationMatch;

    });


    displayDonors(result);
}


// Register donor

function registerDonor() {

    const name =
        document.getElementById("name").value;

    const blood =
        document.getElementById("registerBlood").value;

    const location =
        document.getElementById("registerLocation").value;

    const phone =
        document.getElementById("phone").value;


    if (
        name === "" ||
        blood === "" ||
        location === "" ||
        phone === ""
    ) {

        alert("Please fill all details!");

        return;
    }


    donors.push({

        name: name,
        blood: blood,
        location: location,
        phone: phone

    });


    alert(
        "🎉 Registration successful!\n\n" +
        "Thank you for becoming a blood donor ❤️"
    );


    // Clear form

    document.getElementById("name").value = "";
    document.getElementById("registerBlood").value = "";
    document.getElementById("registerLocation").value = "";
    document.getElementById("phone").value = "";


    displayDonors(donors);

}


// Show all donors when page loads

displayDonors(donors);