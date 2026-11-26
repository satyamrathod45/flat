
const subjects = {
    FLAT: "Formal Language and Automata Theory",
    DAA: "Design and Analysis of Algorithms",
    FAI: "Fundamentals of Artificial Intelligence",
    DIP: "Digital Image Processing"
};

const practicals = {
    FLAT: [
        { number: 1, title: "Study of JFLAP Tool" },
        { number: 2, title: "Study of Other FLAT Tools" },
        { number: 3, title: "NFA for a String Starting with 0" },
        { number: 4, title: "NFA for a String Ending with b" },
        { number: 5, title: "DFA for a String Containing 00" },
        { number: 6, title: "DFA for Second Last Symbol a" },
        { number: 7, title: "PDA for an Even-Length Palindrome" },
        { number: 8, title: "PDA for an Odd-Length Palindrome" },
        { number: 9, title: "Context-Free Grammar in JFLAP" },
        { number: 10, title: "Turing Machine for String Concatenation" }
    ],

    DAA: [],
    FAI: [],
    DIP: []
};

const fileIcon = `
    <svg xmlns="http://www.w3.org/2000/svg"
         viewBox="0 0 24 24" fill="none"
         stroke="currentColor" stroke-width="1.7"
         stroke-linecap="round" stroke-linejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12
                 a2 2 0 0 0 2-2V8z"/>
        <path d="M14 2v6h6"/>
        <path d="M8 13h8M8 17h8"/>
    </svg>
`;

const developmentIcon = `
    <svg xmlns="http://www.w3.org/2000/svg"
         viewBox="0 0 24 24" fill="none"
         stroke="currentColor" stroke-width="1.7"
         stroke-linecap="round" stroke-linejoin="round">
        <path d="m8 6-6 6 6 6"/>
        <path d="m16 6 6 6-6 6"/>
        <path d="m14 4-4 16"/>
    </svg>
`;

let currentSubject = "FLAT";

const container = document.getElementById("practical-container");
const search = document.getElementById("search");
const subjectTitle = document.getElementById("subject-title");
const subjectDescription = document.getElementById("subject-description");

function renderPracticals(query = "") {

    subjectTitle.textContent = `${currentSubject} Practicals`;
    subjectDescription.textContent = subjects[currentSubject];

    const subjectPracticals = practicals[currentSubject];

    // Under development subjects

    if (subjectPracticals.length === 0) {

        search.style.display = "none";

        container.innerHTML = `
            <div class="empty-state">

                <div class="empty-icon">
                    ${developmentIcon}
                </div>

                <h2>Under Development</h2>

                <p>
                    ${currentSubject} practicals are currently
                    being prepared.
                    <br>
                    They will be available soon.
                </p>

                <span class="coming-soon">Coming Soon</span>

            </div>
        `;

        return;
    }

    search.style.display = "block";

    // Search practicals

    const filtered = subjectPracticals.filter(practical => {

        const text = `practical ${practical.number} ${practical.title}`;

        return text.toLowerCase().includes(
            query.toLowerCase().trim()
        );
    });

    if (filtered.length === 0) {

        container.innerHTML = `
            <div class="empty-state">
                <h2>No practicals found</h2>
                <p>Try searching with a different keyword.</p>
            </div>
        `;

        return;
    }

    // Generate practical cards

    container.innerHTML = filtered.map(practical => {

        const filePath =
            `${currentSubject}/72_Practical_${practical.number}.pdf`;

        return `
            <article class="practical-card">

                <div class="card-top">

                    <div class="file-icon">
                        ${fileIcon}
                    </div>

                    <span class="pdf-tag">PDF</span>

                </div>

                <p class="practical-number">
                    PRACTICAL ${String(practical.number).padStart(2, "0")}
                </p>

                <h3>${practical.title}</h3>

                <div class="card-actions">

                    <a href="${filePath}"
                       target="_blank"
                       rel="noopener noreferrer"
                       class="view-btn">
                        View PDF
                    </a>

                    <a href="${filePath}"
                       download
                       class="download-btn">
                        Download
                    </a>

                </div>

            </article>
        `;

    }).join("");
}

// Subject switching

document.querySelectorAll(".subject").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".subject").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        currentSubject = button.dataset.subject;

        search.value = "";

        renderPracticals();
    });
});

// Live search

search.addEventListener("input", event => {
    renderPracticals(event.target.value);
});

// Initial render

renderPracticals();
