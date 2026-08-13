// =========================
// PASSWORD / UNLOCK
// =========================

const passwordInput = document.getElementById("password");
const unlockBtn = document.getElementById("unlockBtn");
const message = document.getElementById("message");

const lockScreen = document.getElementById("lockScreen");
const welcomeScreen = document.getElementById("welcomeScreen");

unlockBtn.addEventListener("click", () => {

    const answer = passwordInput.value.trim().toLowerCase();

    if (answer === "joseph") {

        message.textContent = "ACCESS GRANTED ✓";

        setTimeout(() => {
            lockScreen.style.display = "none";
            welcomeScreen.classList.add("show");
        }, 700);

    } else {

        message.textContent = "ACCESS DENIED ✕";

    }

});


// =========================
// OPEN LETTER
// =========================

const openLetterBtn = document.getElementById("openLetterBtn");
const letterCard = document.getElementById("letterCard");

openLetterBtn.addEventListener("click", () => {

    letterCard.classList.toggle("open");

});


// =========================
// MEMORIES
// =========================

const memoryCards = document.querySelectorAll(".memory-card");
const memoryNote = document.getElementById("memoryNote");

const memories = {

    know: `Dad,

There is something I want you to know that I don't always know how to explain.

Sometimes when you ask me questions and I answer with "I do not know", "I am not sure", or I become quiet, I want you to understand that it is not because I don't care, I am not listening, or I don't value what you say.

Sometimes my mind has many thoughts, but I struggle to organize them into words. Sometimes I need time to understand my own feelings before I can explain them to someone else.

I know my silence can sometimes be frustrating or confusing. I know there are moments when you may wonder why I do not open up more. The truth is, sometimes I am still learning how to express myself.

I am still growing. I am still discovering who I am. I am learning how to communicate, how to handle my emotions, and how to become a better person.

Please know that behind my quiet moments, there is still love, respect, and appreciation.

I hear the advice you give me. I remember the conversations we have. Even when I do not respond the way you expect, your words stay with me.

Thank you for being patient with me. Thank you for giving me time to grow and learn.

I pray that one day I become better at expressing the things my heart already knows.

The Bible says:

"Be completely humble and gentle; be patient, bearing with one another in love."
— Ephesians 4:2

I hope we continue learning to understand each other with patience and love.

The Bible also says:

"A gentle answer turns away wrath, but a harsh word stirs up anger."
— Proverbs 15:1

I want to learn to communicate with kindness, respect, and wisdom.

Thank you for trying to understand me, Dad.`,



    feel: `Dad,

There are many things I don't always say out loud, but I hope you feel them.

I don't always say thank you enough, but I am grateful.

I am grateful for the things you have done, the responsibilities you carry, and the ways you have tried to guide me. Sometimes I may not notice everything in the moment, but as I grow older, I understand more.

I don't always say that I appreciate you, but I do.

I don't always say that I am proud of you, but I am. I know life is not always easy, and I know being a father comes with many challenges. Thank you for continuing to show up.

I don't always say that your advice matters, but it does. The things you teach me, the conversations we have, and even the difficult moments help shape me into the person I am becoming.

I don't always say that I need you, but I do. Even when I try to be independent, I still need your guidance, your wisdom, and your prayers.

I don't always say that I love you, but I hope you know that I do.

Thank you for being my father, my guide, and one of the people who has played an important role in my life.

The Bible says:

"Honor your father and your mother, so that your days may be long in the land the Lord your God is giving you."
— Exodus 20:12

I pray that I continue learning how to show you the honor and appreciation you deserve.

The Bible also says:

"Let all that you do be done in love."
— 1 Corinthians 16:14

And finally:

"Every good and perfect gift is from above, coming down from the Father of the heavenly lights."
— James 1:17

I thank God for the gift of family, and I thank Him for giving me you as my dad.

I love you.`,



    promise: `Dad,

There is a promise I want to make to you.

I know I am not perfect. I know there have been moments where I have made mistakes, moments where I could have listened better, communicated better, and acted with more maturity.

But I want you to know that I am learning.

I promise to keep working on myself, not only for my future, but also because I want to become someone you can be proud of.

I promise to try harder, to be more responsible, and to take my choices more seriously.

I promise to learn from my mistakes instead of allowing them to define me.

I promise to work on the things I struggle with — my communication, my discipline, my attitude, and the way I handle challenges.

I know growth does not happen overnight, but I want you to see that I am trying. Even when progress is slow, I will keep moving forward.

I promise that I will not let my failures become the end of my story. I will use them as lessons that help me become stronger and wiser.

I promise to remember the sacrifices you have made and to never take them for granted.

One day, I hope my actions will speak louder than my words. I hope you will look at the person I become and know that all your guidance, patience, and love helped shape me.

The Bible says:

"Start children off on the way they should go, and even when they are old they will not turn from it."
— Proverbs 22:6

Thank you for guiding me, correcting me, and helping me find my way.

The Bible also says:

"I can do all things through Christ who strengthens me."
— Philippians 4:13

With God's help, I believe I can overcome challenges, grow, and become the person I am meant to be.

My promise is not that I will never make mistakes again.

My promise is that I will keep learning, keep improving, and keep trying.

Dad, thank you for believing in me, even when I have made it difficult.

I hope one day I can repay your love through the person I become.

I love you.`
};


// =========================
// MEMORY BUTTONS
// =========================

memoryCards.forEach((card) => {

    card.addEventListener("click", () => {

        const memoryKey = card.dataset.memory;
        const memoryText = memories[memoryKey];

        if (!memoryText) {
            return;
        }

        // Click the SAME memory again = close it
        if (
            memoryNote.style.display === "block" &&
            memoryNote.dataset.openMemory === memoryKey
        ) {

            memoryNote.style.display = "none";
            memoryNote.innerHTML = "";
            memoryNote.dataset.openMemory = "";

            card.classList.remove("active");

            return;
        }

        // Remove active state from every memory
        memoryCards.forEach((button) => {
            button.classList.remove("active");
        });

        // Highlight selected memory
        card.classList.add("active");

        // Show memory
        memoryNote.innerHTML = memoryText.replace(/\n/g, "<br>");
        memoryNote.style.display = "block";

        // Remember which memory is open
        memoryNote.dataset.openMemory = memoryKey;

    });

});


// =========================
// FINAL SURPRISE BUTTON
// =========================

const finalRevealBtn = document.getElementById("finalRevealBtn");
const photoGallery = document.querySelector(".photo-gallery");
const finalText = document.getElementById("finalText");

finalRevealBtn.addEventListener("click", () => {

    photoGallery.classList.toggle("open");

    if (photoGallery.classList.contains("open")) {

        finalRevealBtn.textContent = "Hide the memories";

        finalText.textContent =
            "These are some of the moments I'll always carry with me. ❤️";

    } else {

        finalRevealBtn.textContent = "Reveal the final surprise";

        finalText.textContent = "";

    }

});


// =========================
// PHOTO FULLSCREEN VIEWER
// =========================

const photoCards = document.querySelectorAll(".photo-card");

const photoViewer = document.getElementById("photoViewer");
const photoFlip = document.getElementById("photoFlip");

const viewerImage = document.getElementById("viewerImage");
const viewerMessage = document.getElementById("viewerMessage");


// Timers for the animation
let flipTimer;
let closeTimer;


// =========================
// CLICK PHOTO
// =========================

photoCards.forEach((card) => {

    card.addEventListener("click", () => {

        const image = card.querySelector("img");

        // If there is no image, don't open anything
        if (!image) {
            return;
        }

        // Clear any old timers
        clearTimeout(flipTimer);
        clearTimeout(closeTimer);


        // Remove selected state from all photos
        photoCards.forEach((photo) => {
            photo.classList.remove("selected");
        });


        // Orange selected effect
        card.classList.add("selected");


        // Put clicked image into fullscreen viewer
        viewerImage.src = image.src;
        viewerImage.alt = image.alt;


        // Get the message attached to this photo
        viewerMessage.textContent =
            card.dataset.message || "A special memory with Dad.";


        // Make sure it starts on the FRONT
        photoFlip.classList.remove("flipped");


        // Show fullscreen viewer
        photoViewer.classList.add("show");


        // =========================
        // AFTER 5 SECONDS
        // FLIP TO MESSAGE
        // =========================

        flipTimer = setTimeout(() => {

            photoFlip.classList.add("flipped");

        }, 5000);


        // =========================
        // AFTER 20 SECONDS TOTAL
        // CLOSE VIEWER
        //
        // 5 seconds viewing photo
        // + 15 seconds message
        // = 20 seconds
        // =========================

        closeTimer = setTimeout(() => {

            photoViewer.classList.remove("show");
            photoFlip.classList.remove("flipped");

            card.classList.remove("selected");

            viewerImage.src = "";
            viewerMessage.textContent = "";

        }, 20000);

    });

});


// =========================
// CLICK OUTSIDE PHOTO
// =========================

photoViewer.addEventListener("click", (event) => {

    if (event.target === photoViewer) {

        clearTimeout(flipTimer);
        clearTimeout(closeTimer);

        photoViewer.classList.remove("show");
        photoFlip.classList.remove("flipped");

        photoCards.forEach((card) => {
            card.classList.remove("selected");
        });

    }

});