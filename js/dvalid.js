<script>
function dValidate() {
    var names = document.getElementById('fname').value;
    var age = document.getElementById('fage').value;
    var weight = document.getElementById('fweight').value;
    var email = document.getElementById('femail').value;
    var phone = document.getElementById('fphone').value;
    var type = document.getElementById('ftype').value.toUpperCase();
    var details = document.getElementById('fdetails').value;

    if(names.length < 3){
        alert("Enter your full name..!");
        return false;
    } else if (age.length < 1) {
        alert("Enter valid age..!");
        return false;
    } else if (weight.length < 2) {
        alert("Enter valid weight..!");
        return false;
    } else if (email.length < 3) {
        alert("Enter your email address..!");
        return false;
    } else if (phone.length < 10) {
        alert("Enter a valid phone number..!");
        return false;
    } else if (type.length < 2) {
        alert("Enter your blood type..!");
        return false;
    } else if (details.length < 15) {
        alert("Fill your details");
        return false;
    } else {
        alert("Your appointment has been booked..! You will receive a phone call for all instructions.");

        // --- Update blood stock ---
        let stock = JSON.parse(localStorage.getItem('bloodStock')) || {
            'A+':0, 'A-':0, 'B+':0, 'B-':0,
            'AB+':0, 'AB-':0, 'O+':0, 'O-':0
        };
        if(stock[type] !== undefined){
            stock[type] += 1;
        }
        localStorage.setItem('bloodStock', JSON.stringify(stock));

        // --- Save donor info ---
        let donors = JSON.parse(localStorage.getItem('donors')) || [];
        donors.push({
            name: names,
            age: age,
            bloodType: type,
            date: new Date().toLocaleDateString(),
            action: 'Donating'
        });
        localStorage.setItem('donors', JSON.stringify(donors));
    }
}
</script>
