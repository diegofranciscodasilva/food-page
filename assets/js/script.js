const mobileBtnOpen = document.getElementById("mobile_btn_open")
const mobileBtnClose = document.getElementById("mobile_btn_close")
const mobileMenu = document.getElementById("mobile_menu")
const mobileNavLinks = document.querySelectorAll("#mobile_nav_list .nav-item a")

if (mobileBtnOpen && mobileMenu) {
    mobileBtnOpen.addEventListener("click", () => {
        mobileMenu.classList.add("active")
    })
}

if (mobileBtnClose && mobileMenu) {
    mobileBtnClose.addEventListener("click", () => {
        mobileMenu.classList.remove("active")
    })
}

if (mobileNavLinks.length > 0 && mobileMenu) {
    mobileNavLinks.forEach(link => {
        link.addEventListener("click", () => {
            mobileMenu.classList.remove("active")
        })
    })
}

const shadowHeader = () => {
    const header = document.querySelector("header")
    if (header) {
        window.scrollY >= 50
            ? header.classList.add("shadow_header")
            : header.classList.remove("shadow_header")
    }
}

const scrollUp = () => {
    const scrollUp = document.getElementById("scroll-up")
    if (scrollUp) {
        window.scrollY >= 350
            ? scrollUp.classList.add("show-scroll")
            : scrollUp.classList.remove("show-scroll")
    }
}

window.addEventListener("scroll", () => {
    shadowHeader()
    scrollUp()
})
