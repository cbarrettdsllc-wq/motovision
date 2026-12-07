
const motorcycles = {
    "Harley-Davidson": {
        "Softail": ["Fat Boy", "Heritage Classic", "Low Rider S"],
        "Touring": ["Street Glide", "Road Glide", "Road King"]
    },
    "Indian": {
        "Cruiser": ["Chief", "Scout", "Super Chief"]
    },
    "Honda": {
        "Cruiser": ["Rebel 500", "Rebel 1100", "Shadow Phantom"]
    },
    "Yamaha": {
        "Cruiser": ["Bolt", "V Star 250"]
    },
    "Kawasaki": {
        "Cruiser": ["Vulcan S", "Vulcan 900"]
    },
    "Suzuki": {
        "Cruiser": ["Boulevard C50", "Boulevard M109R"]
    }
};

function updateModels() {
    const make = document.getElementById("make").value;
    const modelSelect = document.getElementById("model");

    modelSelect.innerHTML = '<option value="">Select Model</option>';

    if (!make || !motorcycles[make]) return;

    Object.entries(motorcycles[make]).forEach(([category, models]) => {
        models.forEach(model => {
            const option = document.createElement("option");
            option.value = model;
            option.textContent = model;
            modelSelect.appendChild(option);
        });
    });
}

function startBuild() {
    const year = document.getElementById("year").value;
    const make = document.getElementById("make").value;
    const model = document.getElementById("model").value;

    if (!year || !make || !model) {
        alert("Please select a year, make, and model.");
        return;
    }

    document.getElementById("result").innerHTML =
        `<h3>Your Motorcycle</h3>
         <p>${year} ${make} ${model}</p>
         <p>Your MotoVision build is ready to begin!</p>`;
}
