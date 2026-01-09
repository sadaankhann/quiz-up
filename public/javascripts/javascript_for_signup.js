const afterThisDiv = document.querySelector('.signButton');

function userStatus(status, statusForAttributes) {

    const userExistDiv = document.createElement('div');

    // classes
    userExistDiv.className =
        'relative top-3 transition-all duration-700 ease-in-out userExistDiv flex justify-center items-center pl-5 h-[30px] w-full rounded-lg text-white font-bold';

    (statusForAttributes) ? userExistDiv.classList.add('bg-green-500') : userExistDiv.classList.add('bg-red-500')

    // image
    const infoImg = document.createElement('img');
    (statusForAttributes) ? infoImg.src = '../images/check-mark.png' : infoImg.src = '../images/info.png'
    infoImg.className = 'h-[20px] rounded-lg mr-2';
    infoImg.alt = 'info';

    // text
    const text = document.createTextNode(`${status}`);

    // append
    userExistDiv.appendChild(infoImg);
    userExistDiv.appendChild(text);

    // add to page (example)
    afterThisDiv.appendChild(userExistDiv);

    setTimeout(()=>{
        userExistDiv.remove();
    }, 2000)

}

async function submitForm(e) {
    e.preventDefault();

    let form = e.target;

    const response = await fetch('/signupform', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            username: form.username.value,
            profilePicture: form.profilepicture.value,
            email: form.email.value,
            password: form.password.value,
            confirmpassword: form.confirmpassword.value
        })
    });

    const data = await response.json();
    form.reset();

    if (!data.success) {
        userStatus(data.message, false);
    }
    else {
        window.location.href = "/";
    }
}