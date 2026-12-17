const metricControls = document.querySelector('.results-metric-controls');
const metricOptions = Array.from(metricControls.querySelectorAll('button'), (button) => ({
    button,
    panel: document.getElementById(button.getAttribute('aria-controls')),
}));

function showResultsMetric(selected) {
    for (const option of metricOptions) {
        const active = option === selected;
        option.panel.hidden = !active;
        option.button.setAttribute('aria-pressed', String(active));
    }
}

for (const option of metricOptions) {
    option.button.addEventListener('click', () => showResultsMetric(option));
}

showResultsMetric(metricOptions[0]);
metricControls.hidden = false;
