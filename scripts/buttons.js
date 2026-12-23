const fullstack = document.getElementById("full-stack");

const appear_sign = (status, type) => {
    if (status == 'appear' || status == 'disappear') {
        type.style.animation = `${status} 0.5s forwards`;
    }
}