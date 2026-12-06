// 1. Mobile menu toggle
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', function () {
    navLinks.classList.toggle('open');
});

// close the mobile menu after a link is clicked
navLinks.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
        navLinks.classList.remove('open');
    }
});

// 2. Pop-up form open and close
const popup = document.getElementById('popup');
const openButtons = document.querySelectorAll('.openpopup');

for (const button of openButtons) {
    button.addEventListener('click', function () {
        popup.classList.add('open');
        navLinks.classList.remove('open');
    });
}

document.getElementById('close-popup').addEventListener('click', function () {
    popup.classList.remove('open');
});

// click on the dark area outside the box closes it
popup.addEventListener('click', function (e) {
    if (e.target === popup) {
        popup.classList.remove('open');
    }
});

// Esc key closes it
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        popup.classList.remove('open');
    }
});

// When the form is submitted, build the WhatsApp message first.
// The form then opens WhatsApp (see action in index.html).
document.getElementById('popup-form').addEventListener('submit', function () {
    const eventType = document.querySelector('input[name="type"]:checked').value;
    const text = `Hi Drink Eightounce! Pop-up enquiry
Name: ${document.getElementById('p-name').value}
Contact: ${document.getElementById('p-phone').value}
Email: ${document.getElementById('p-email').value}
Venue: ${document.getElementById('p-venue').value}
Event type: ${eventType}
Date: ${document.getElementById('p-date').value}
Message: ${document.getElementById('p-note').value}`;
    document.getElementById('message-field').value = text;
});

// 3. Flipbook menu
// only the leaves that are visible on this screen (phone pages or laptop spreads)
const allLeaves = document.querySelectorAll('.leaf');
const leaves = [];
for (const leaf of allLeaves) {
    if (leaf.offsetParent !== null) {
        leaves.push(leaf);
    }
}
const pageCount = document.getElementById('page-count');
let currentPage = 0;

// the first leaf must be on top, so give higher z-index to earlier leaves
for (let i = 0; i < leaves.length; i++) {
    leaves[i].style.zIndex = leaves.length - i;
}

function updateCount() {
    if (currentPage === 0) {
        pageCount.textContent = 'Cover';
    } else {
        pageCount.textContent = `Page ${currentPage} of ${leaves.length - 1}`;
    }
}

function nextPage() {
    if (currentPage < leaves.length - 1) {
        leaves[currentPage].classList.add('turned');
        currentPage++;
        updateCount();
    }
}

function prevPage() {
    if (currentPage > 0) {
        currentPage--;
        leaves[currentPage].classList.remove('turned');
        updateCount();
    }
}

document.getElementById('next-page').addEventListener('click', nextPage);
document.getElementById('prev-page').addEventListener('click', prevPage);

// tapping the book itself also turns to the next page
document.getElementById('book').addEventListener('click', nextPage);

// 4. Sticky notes fade in on scroll + highlight current nav link
const pairs = document.querySelectorAll('.note-pair');
const sections = document.querySelectorAll('main section');
const links = document.querySelectorAll('#nav-links a');

function onScroll() {
    const bottomOfScreen = window.scrollY + window.innerHeight;

    for (const pair of pairs) {
        let top = 0;
        let item = pair;
        while (item) {
            top += item.offsetTop;
            item = item.offsetParent;
        }
        if (top < bottomOfScreen - 60) {
            pair.classList.add('show');
        }
    }

    let currentId = 'home';
    for (const section of sections) {
        if (section.offsetTop - 120 <= window.scrollY && section.id !== 'intro') {
            currentId = section.id;
        }
    }
    for (const link of links) {
        if (link.getAttribute('href') === `#${currentId}`) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    }
}

window.addEventListener('scroll', onScroll);
window.addEventListener('DOMContentLoaded', onScroll);
