const navMenu = document.getElementById('nav-menu'),
    navToggle = document.getElementById('nav-toggle'),
    navClose = document.getElementById('nav-close');

if(navToggle){
    navToggle.addEventListener('click',()=>{
        navMenu.classList.add('show-menu')
    })
}

if(navClose){
    navClose.addEventListener('click',()=>{
        navMenu.classList.remove('show-menu')
    })
}

const navLink = document.querySelectorAll('.nav__link')

function smoothScrollToHash(hash, { updateUrl = true } = {}) {
    if(!hash || !hash.startsWith('#') || hash === '#') return

    const target = document.querySelector(hash)
    if(!target) return

    const header = document.getElementById('header')
    const headerHeight = header ? header.offsetHeight : 0
    const y = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 8

    window.scrollTo({ top: y, behavior: 'smooth' })

    if(updateUrl) {
        history.pushState(null, '', hash)
    }
}

function linkAction(e){
    const navMenu = document.getElementById('nav-menu')
    navMenu.classList.remove('show-menu')

    const isMobileNav = window.matchMedia('(max-width: 767px)').matches
    if(!isMobileNav) return

    const href = e.currentTarget.getAttribute('href')
    if(!href || !href.startsWith('#') || href === '#') return

    e.preventDefault()
    smoothScrollToHash(href)
}
navLink.forEach(n => n.addEventListener('click', linkAction))

const inPageLinks = document.querySelectorAll('a[href^="#"]')
inPageLinks.forEach((a) => {
    a.addEventListener('click', (e) => {
        const isMobileNav = window.matchMedia('(max-width: 767px)').matches
        if(!isMobileNav) return

        const href = a.getAttribute('href')
        if(!href || !href.startsWith('#') || href === '#') return

        if(a.classList.contains('nav__link')) return

        e.preventDefault()
        smoothScrollToHash(href)
    })
})

window.addEventListener('load', () => {
    const isMobileNav = window.matchMedia('(max-width: 767px)').matches
    if(!isMobileNav) return
    if(!window.location.hash) return

    const hash = window.location.hash
    history.replaceState(null, '', hash)
    smoothScrollToHash(hash, { updateUrl: false })
})

const skillsContent = document.getElementsByClassName('skills__content'),
      skillsHeader = document.querySelectorAll('.skills__header')

      function toggleSkills() {
        let itemClass = this.parentNode.className

        for(i = 0; i < skillsContent.length; i++) {
          skillsContent[i].className = 'skills__content skills__close'
        }
        if(itemClass === 'skills__content skills__close'){
          this.parentNode.className = 'skills__content skills__open'
        }
      }
      
      skillsHeader.forEach((el) => {
        el.addEventListener('click', toggleSkills)
      })

const tabs = document.querySelectorAll('[data-target]'),
      tabContents = document.querySelectorAll('[data-content]')

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const target = document.querySelector(tab.dataset.target)

    tabContents.forEach(tabContent => {
      tabContent.classList.remove('qualification__active')
    })
    target.classList.add('qualification__active')

    tabs.forEach(tab => {
      tab.classList.remove('qualification__active')
    })
    tab.classList.add('qualification__active')
  })
})


const sections = document.querySelectorAll('section[id]')

function scrollActive(){
    sections.forEach(current =>{
        const sectionHeight = current.clientHeight
        const sectionTop = current.getBoundingClientRect().top;
        const sectionId = current.getAttribute('id')
        if(sectionTop <= window.innerHeight / 2 && sectionTop + sectionHeight >= window.innerHeight / 2){
            document.querySelector('.nav__menu a[href*=' + sectionId + ']').classList.add('active-link')
        }else{
            document.querySelector('.nav__menu a[href*=' + sectionId + ']').classList.remove('active-link')
        }
    })
}
window.addEventListener('scroll', scrollActive)

function scrollHeader(){
    const nav = document.getElementById('header')
    if(this.scrollY >= 80) nav.classList.add('scroll-header'); else nav.classList.remove('scroll-header')
  }
  window.addEventListener('scroll', scrollHeader)

function scrollUp(){
    const scrollUp = document.getElementById('scroll-up');
    if(this.scrollY >= 560) scrollUp.classList.add('show-scroll'); else scrollUp.classList.remove('show-scroll')
  }
  window.addEventListener('scroll', scrollUp)

const themeButton = document.getElementById('theme-button')
const darkTheme = 'dark-theme'
const iconTheme = 'uil-sun'

const selectedTheme = localStorage.getItem('selected-theme')
const selectedIcon = localStorage.getItem('selected-icon')

const getCurrentTheme = () => document.body.classList.contains(darkTheme) ? 'dark' : 'light'
const getCurrentIcon = () => themeButton.classList.contains(iconTheme) ? 'uil-moon' : 'uil-sun'

if (selectedTheme) {
  document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme)
  themeButton.classList[selectedIcon === 'uil-moon' ? 'add' : 'remove'](iconTheme)
}

themeButton.addEventListener('click', () => {
    document.body.classList.toggle(darkTheme)
    themeButton.classList.toggle(iconTheme)
    localStorage.setItem('selected-theme', getCurrentTheme())
    localStorage.setItem('selected-icon', getCurrentIcon())
})