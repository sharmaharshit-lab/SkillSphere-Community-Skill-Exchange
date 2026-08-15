"use strict";

/*=====================================
Achievement & Dashboard Statistics
=====================================*/

/**
 * Returns dashboard statistics for the current user
 */
function getDashboardStats(user) {

    return {

        teach: user.teachSkills ? user.teachSkills.length : 0,

        learn: user.learnSkills ? user.learnSkills.length : 0,

        goals: user.goals ? user.goals.length : 0,

        streak: user.streak || 0

    };

}

/* ========================================
   Learning Progress
======================================== */

function getLearningProgress() {

    const currentUser = getCurrentUser();

    if (!currentUser) {

        return [];

    }

    return currentUser.goals || [];

}