document.addEventListener('DOMContentLoaded', () => {
    // Mock Data for Unassigned Issues
    const unassignedIssues = [
        {
            id: 16797,
            statusColor: 'orange',
            title: '[CS (Dev)] Security M7 : Cscape showing the warning as attached Image after checking all the options',
            meta: 'software - 2026-02-03 12:11'
        },
        {
            id: 16714,
            statusColor: 'orange',
            title: '[CS (Dev)] Security Cscan: Changing communication from MiniUSB to Ethernet while login security Cscan Then Cscape not connect.',
            meta: 'software - 2026-02-03 11:47'
        },
        {
            id: 16789,
            statusColor: 'orange',
            title: '[CS (Released)] Changing Variable name, "Do you want to update...?" misses Canvas enhanced attributes',
            meta: 'Software - 2026-02-03 11:47'
        },
        {
            id: 16790,
            statusColor: 'green',
            title: '[CS (Dev)] Modified program with MOD flag active does not ask to save on Cscape close',
            meta: '[All Projects] Software - 2026-02-03 11:47'
        },
        {
            id: 16810,
            statusColor: 'orange',
            title: '[CS (Dev)] VBAL/IEC Program variable window- Change text from clear to delete variable',
            meta: '[All Projects] Software - 2026-02-03 11:24'
        },
        {
            id: 16812,
            statusColor: 'orange',
            title: '[CS (Dev)] Correct spelling mistakes in font creation wizard',
            meta: '[All Projects] Software - 2026-02-03 11:24'
        },
        {
            id: 16813,
            statusColor: 'red',
            title: '[OCS FW (Dev)] EIP Scanner repeatedly closes and reopens all adapter connections when a single adapter experiences a Forward Open failure',
            meta: '[All Projects] Firmware - 2026-02-03 11:17'
        },
        {
            id: 16814,
            statusColor: 'orange',
            title: '[OCS FW (Released)] The device continuously restarts after downloading a program with recipe configuration.',
            meta: 'Firmware - 2026-02-03 11:09'
        },
        {
            id: 16811,
            statusColor: 'orange',
            title: '[CS (Dev)] Webmi 2.0 - M4 webmi published package has an issue.',
            meta: 'software - 2026-02-03 10:56'
        },
        {
            id: 16809,
            statusColor: 'orange',
            title: '[OCS FW (Dev)] M7: PGM / Clone Load - Password Credential Entry Page UI Improvement',
            meta: 'Firmware - 2026-02-03 07:55'
        }
    ];

    // Mock Data for Reported by Me
    const reportedIssues = [
        {
            id: 16738,
            statusColor: 'green',
            title: '[CS (Dev)] CS10: Allowing Publishing to RM for Lower M4 and M7 Firmware Versions',
            meta: 'software - 2026-02-03 11:41'
        },
        {
            id: 16526,
            statusColor: 'red',
            title: '[CS (Dev)] CS10: PGM Access Configuration Should Not Allow Partial Configuration',
            meta: 'software - 2026-02-03 10:13'
        },
        {
            id: 16809,
            statusColor: 'orange',
            title: '[OCS FW (Dev)] M7: PGM / Clone Load - Password Credential Entry Page UI Improvement',
            meta: 'Firmware - 2026-02-03 07:55'
        },
        {
            id: 16722,
            statusColor: 'orange',
            title: '[OCS FW (Dev)] CS 10+ M7: Security Feature "Upload" Is Not Providing Security',
            meta: 'Firmware - 2026-02-03 07:10'
        },
        {
            id: 16754,
            statusColor: 'orange',
            title: '[CS (Dev)] CS10: Font Migration from WebMI 1.0 to 2.0 is Not Working',
            meta: 'software - 2026-02-03 04:18'
        }
    ];

    // Mock Data for Timeline
    const timelineEvents = [
        {
            user: 'rajesh.jodumunthala',
            action: 'commented on Issue 16615',
            time: '2026-02-03 12:11',
            avatarColor: '#5cb85c' // Mock avatar color
        },
        {
            user: 'munnakumar.pandit',
            action: 'commented on Issue 16797',
            time: '2026-02-03 12:11',
            avatarColor: '#5bc0de'
        },
        {
            user: 'Ramesh.Aatla',
            action: 'commented on Issue 16714',
            time: '2026-02-03 11:47',
            avatarColor: '#5cb85c'
        },
        {
            user: 'varsha.chakraborty',
            action: 'commented on Issue 16790',
            time: '2026-02-03 11:47',
            avatarColor: '#f0ad4e'
        },
        {
            user: 'varsha.chakraborty',
            action: 'commented on Issue 16797',
            time: '2026-02-03 11:43',
            avatarColor: '#f0ad4e'
        },
        {
            user: 'Vikash.Ranjan',
            action: 'commented on Issue 16738',
            time: '2026-02-03 11:41',
            avatarColor: '#5cb85c'
        },
        {
            user: 'Vikash.Ranjan',
            action: 'resolved Issue 16738',
            time: '2026-02-03 11:41',
            avatarColor: '#5cb85c'
        },
        {
            user: 'varsha.chakraborty',
            action: 'closed Issue 14454',
            time: '2026-02-03 11:39',
            avatarColor: '#f0ad4e'
        }
    ];

    // Render Function
    function renderIssues(containerId, issues) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = issues.map(issue => `
            <div class="issue-item">
                <div class="status-bar status-${issue.statusColor}"></div>
                <div class="issue-id">
                    <i class="fa-solid fa-note-sticky" style="color: ${getStatusColorHex(issue.statusColor)}"></i>
                </div>
                <div class="issue-icons">
                    <i class="fa-solid fa-pencil"></i>
                    <i class="fa-solid fa-paperclip"></i>
                </div>
                <div class="issue-details">
                    <a href="#" class="issue-title"><span style="color:#777">${issue.id}</span> ${issue.title}</a>
                    <div class="issue-meta">${issue.meta}</div>
                </div>
            </div>
        `).join('');
    }

    function renderTimeline(containerId, events) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = events.map(event => `
            <div class="timeline-item">
                <div class="timeline-icon" style="background-color: transparent;">
                   <i class="fa-solid fa-user-circle" style="font-size: 28px; color: ${event.avatarColor}"></i>
                </div>
                <div class="timeline-content">
                    <div>
                        <a href="#" class="timeline-user">${event.user}</a>
                        <span class="timeline-action">${event.action}</span>
                    </div>
                    <div class="timeline-time">
                        <i class="fa-regular fa-clock"></i>
                        <span>${event.time}</span>
                    </div>
                </div>
            </div>
        `).join('');
    }

    function getStatusColorHex(colorName) {
        const colors = {
            'green': '#5cb85c',
            'orange': '#f0ad4e',
            'red': '#d9534f',
            'blue': '#337ab7'
        };
        return colors[colorName] || '#777';
    }

    // Initialize
    renderIssues('unassigned-list', unassignedIssues);
    renderIssues('reported-list', reportedIssues);
    renderTimeline('timeline-list', timelineEvents);
});
