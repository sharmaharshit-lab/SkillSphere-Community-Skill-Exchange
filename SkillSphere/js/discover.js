"use strict";

/* ========================================
   DISCOVER PAGE
======================================== */

const currentUser = getCurrentUser();


/* Protect Page */

if (!currentUser) {

    window.location.href = "login.html";

}


/* ========================================
   Elements
======================================== */

const discoverList =
    document.getElementById("discoverList");

const partnerCount =
    document.getElementById("partnerCount");

const skillSearch =
    document.getElementById("skillSearch");


/* ========================================
   Load Partners
======================================== */

function displayPartners(search = "") {

    discoverList.innerHTML = "";

    let partners =
        getRecommendedPartners(currentUser);


    /* Search */

    if (search.trim() !== "") {

        const keyword =
            search.toLowerCase().trim();

        partners =
            partners.filter(partner =>

                partner.teaches
                    .toLowerCase()
                    .includes(keyword)

                ||

                partner.skills.some(skill =>
                    skill
                        .toLowerCase()
                        .includes(keyword)
                )

            );

    }


    /* Count */

    partnerCount.textContent =
        `${partners.length} ${
            partners.length === 1
                ? "Partner"
                : "Partners"
        }`;


    /* No Results */

    if (partners.length === 0) {

        discoverList.innerHTML = `

            <div class="no-partners">

                <h3>
                    No learning partners found
                </h3>

                <p>
                    Try searching for another skill.
                </p>

            </div>

        `;

        return;

    }


    /* Display Partners */

    partners.forEach(partner => {

        discoverList.innerHTML += `

            <div class="discover-partner">

                <div class="discover-avatar">

                    ${partner.avatar}

                </div>


                <div class="discover-info">

                    <h3>
                        ${partner.name}
                    </h3>

                    <p>
                        Can teach
                        <strong>
                            ${partner.teaches}
                        </strong>
                    </p>


                    <div class="discover-skills">

                        ${partner.skills
                            .map(skill =>
                                `<span>${skill}</span>`
                            )
                            .join("")
                        }

                    </div>

                </div>


                <div class="discover-match">

                    <strong>
                        ${partner.match}%
                    </strong>

                    <span>
                        Match
                    </span>

                </div>

            </div>

        `;

    });

}


/* ========================================
   Search
======================================== */

skillSearch.addEventListener(
    "input",
    () => {

        displayPartners(
            skillSearch.value
        );

    }
);


/* ========================================
   Initial Display
======================================== */

displayPartners();