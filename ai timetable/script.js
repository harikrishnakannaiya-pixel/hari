function generateSubjectFields() {
    const num = parseInt(document.getElementById('numSubjects').value);
    const container = document.getElementById('subjects-container');
    container.innerHTML = "";

    for (let i = 1; i <= num; i++) {
        container.innerHTML += `
            <div class="form-group">
                <label>Subject ${i} Name:</label>
                <input type="text" id="subjectName${i}" required>
                <label>Subject ${i} Teacher:</label>
                <input type="text" id="subjectTeacher${i}" required>
            </div>
        `;
    }
}

document.getElementById('timetable-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const numSubjects = parseInt(document.getElementById('numSubjects').value);
    const numSections = parseInt(document.getElementById('numSections').value);
    const periodsPerDay = parseInt(document.getElementById('periodsPerDay').value);
    const subjects = [];

    for (let i = 1; i <= numSubjects; i++) {
        const name = document.getElementById(`subjectName${i}`).value;
        const teacher = document.getElementById(`subjectTeacher${i}`).value;
        subjects.push({ name, teacher });
    }

    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
    const output = document.getElementById('output');
    output.innerHTML = "";

    for (let sec = 0; sec < numSections; sec++) {
        const sectionName = String.fromCharCode(65 + sec); // A, B, C, ...
        let tableHTML = `<div class="timetable"><h2>Section ${sectionName}</h2><table><thead><tr><th>Day</th>`;

        for (let p = 1; p <= periodsPerDay; p++) {
            tableHTML += `<th>Period ${p}</th>`;
        }

        tableHTML += `</tr></thead><tbody>`;

        days.forEach(day => {
            tableHTML += `<tr><td>${day}</td>`;
            let shuffledSubjects = [...subjects];
            shuffledSubjects.sort(() => 0.5 - Math.random());

            for (let p = 0; p < periodsPerDay; p++) {
                const subject = shuffledSubjects[p % shuffledSubjects.length];
                tableHTML += `<td>${subject.name}<br><small>(${subject.teacher})</small></td>`;
            }

            tableHTML += `</tr>`;
        });

        tableHTML += `</tbody></table></div>`;
        output.innerHTML += tableHTML;
    }
});
