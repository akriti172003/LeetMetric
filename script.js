document.addEventListener("DOMContentLoaded", function () {

    const searchButton = document.getElementById("search-btn");
    const usernameInput = document.getElementById("user-input");

    const statsContainer = document.querySelector(".stats-container");

    const easyProgressCircle = document.querySelector(".easy-progress");
    const mediumProgressCircle = document.querySelector(".medium-progress");
    const hardProgressCircle = document.querySelector(".hard-progress");

    const easyLabel = document.getElementById("easy-label");
    const mediumLabel = document.getElementById("medium-label");
    const hardLabel = document.getElementById("hard-label");

    const cardStatsContainer = document.querySelector(".stats-cards");


    // Validate Username
    function validateUsername(username) {

        if (username.trim() === "") {
            alert("Username should not be empty");
            return false;
        }

        const regex = /^[a-zA-Z0-9_-]{1,15}$/;

        const isMatching = regex.test(username);

        if (!isMatching) {
            alert("Invalid Username");
        }

        return isMatching;
    }


    // Fetch User Details
    async function fetchUserDetails(username) {

        try {

            searchButton.textContent = "Searching...";
            searchButton.disabled = true;

            statsContainer.classList.remove("hidden");

            // UPDATED WORKING API
            const response = await fetch(
                `https://leetcode-api-faisalshohag.vercel.app/${username}`
            );

            if (!response.ok) {
                throw new Error("Unable to fetch user details");
            }

            const data = await response.json();

            console.log("LeetCode Data:", data);

            displayUserData(data);

        }
        catch (error) {

            console.log(error);

            statsContainer.innerHTML = `
                <p style="color:red; font-size:18px;">
                    ${error.message}
                </p>
            `;
        }
        finally {

            searchButton.textContent = "Search";
            searchButton.disabled = false;

        }
    }


    // Update Progress Circle
    function updateProgress(solved, total, label, circle) {

        const progressDegree = (solved / total) * 100;

        circle.style.setProperty(
            "--progress-degree",
            `${progressDegree}%`
        );

        label.textContent = `${solved}/${total}`;
    }


    // Display User Data
    function displayUserData(data) {

        console.log("Inside display:", data);

        // Check if stats exist
        if (!data.totalSolved && data.totalSolved !== 0) {

            statsContainer.innerHTML = `
                <p style="color:red; font-size:18px;">
                    User stats not found.
                </p>
            `;

            return;
        }


        // Total Questions
        const totalEasyQues = data.totalQuestions.easy;
        const totalMediumQues = data.totalQuestions.medium;
        const totalHardQues = data.totalQuestions.hard;


        // Solved Questions
        const solvedEasyQues = data.easySolved;
        const solvedMediumQues = data.mediumSolved;
        const solvedHardQues = data.hardSolved;

        const totalSolved = data.totalSolved;


        // Update Progress Circles
        updateProgress(
            solvedEasyQues,
            totalEasyQues,
            easyLabel,
            easyProgressCircle
        );

        updateProgress(
            solvedMediumQues,
            totalMediumQues,
            mediumLabel,
            mediumProgressCircle
        );

        updateProgress(
            solvedHardQues,
            totalHardQues,
            hardLabel,
            hardProgressCircle
        );


        // Cards Data
        const cardsData = [

            {
                label: "Total Solved",
                value: totalSolved
            },

            {
                label: "Easy Solved",
                value: solvedEasyQues
            },

            {
                label: "Medium Solved",
                value: solvedMediumQues
            },

            {
                label: "Hard Solved",
                value: solvedHardQues
            }

        ];


        // Render Cards
        cardStatsContainer.innerHTML = cardsData.map(
            item =>

                `
                <div class="card">
                    <h4>${item.label}</h4>
                    <p>${item.value}</p>
                </div>
                `

        ).join("");

    }


    // Search Button Event
    searchButton.addEventListener("click", function () {

        const username = usernameInput.value.trim();

        console.log("logging username:", username);

        if (validateUsername(username)) {

            fetchUserDetails(username);

        }

    });

});