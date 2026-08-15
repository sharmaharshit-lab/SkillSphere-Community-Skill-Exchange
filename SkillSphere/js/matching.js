"use strict";

/* ========================================
   REAL SKILL MATCHING SYSTEM
======================================== */


/* ========================================
   Normalize Skill
======================================== */

function normalizeSkill(skill) {

    return skill
        .trim()
        .toLowerCase();

}


/* ========================================
   Calculate Match
======================================== */

function calculateSkillMatch(currentUser, otherUser) {

    const wantedSkills =
        currentUser.learnSkills || [];

    const offeredSkills =
        otherUser.teachSkills || [];


    if (
        wantedSkills.length === 0 ||
        offeredSkills.length === 0
    ) {

        return {
            percentage: 0,
            matchedSkills: []
        };

    }


    const matchedSkills =
        wantedSkills.filter(wantedSkill =>

            offeredSkills.some(offeredSkill =>

                normalizeSkill(offeredSkill) ===
                normalizeSkill(wantedSkill)

            )

        );


    const percentage =
        Math.round(
            (matchedSkills.length /
            wantedSkills.length) * 100
        );


    return {

        percentage: percentage,

        matchedSkills: matchedSkills

    };

}


/* ========================================
   Get Recommended Partners
======================================== */

function getRecommendedPartners(currentUser) {

    const users = getUsers();

    const recommendations = [];


    users.forEach(user => {

        /* Don't recommend yourself */

        if (user.id === currentUser.id) {

            return;

        }


        const match =
            calculateSkillMatch(
                currentUser,
                user
            );


        /* Only recommend users with a match */

        if (match.percentage > 0) {

            recommendations.push({

                id: user.id,

                name: user.name,

                skills:
                    user.teachSkills || [],

                teaches:
                    match.matchedSkills.join(", "),

                match:
                    match.percentage,

                avatar:
                    user.name
                        .charAt(0)
                        .toUpperCase(),

                matchedSkills:
                    match.matchedSkills

            });

        }

    });


    /* Highest match first */

    recommendations.sort(
        (a, b) =>
            b.match - a.match
    );


    return recommendations;

}