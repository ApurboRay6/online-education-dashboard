$(document).ready(function () {
    $('select').niceSelect();
});

// STRAT: sidebar Dropdown Menus 
window.addEventListener("DOMContentLoaded", () => {
    // 1. Handle Top Level Dropdowns (My Courses)
    const topLevelMenus = document.querySelectorAll('.dropdown-menus > a');

    topLevelMenus.forEach((link) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();

            const parent = link.parentElement;
            const subMenu = parent.querySelector('.dropdown-sub-menu');


            document.querySelectorAll('.dropdown-sub-menu').forEach(menu => {
                if (menu !== subMenu) menu.classList.remove('active');
            });

            subMenu.classList.toggle('active');
        });
    });

    const categoryLinks = document.querySelectorAll('.dropdown-categories > a');

    categoryLinks.forEach((link) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();

            const subCat = link.parentElement.querySelector('.categories-item');
            subCat.classList.toggle('active');
        });
    });

    document.addEventListener('click', () => {
        document.querySelectorAll('.dropdown-sub-menu, .categories-item').forEach(menu => {
            menu.classList.remove('active');
        });
    });
});

// STRAT: Sidebar Toggle Btn Icon
let sidebarToggleBtn = document.getElementById('sidebar-toggle-btn');
let sidebar = document.querySelector('.sidebar');
let mainWraperBox = document.querySelector('.main-wraper-box');

sidebarToggleBtn.addEventListener('click', () => {
    sidebar.classList.toggle('active');
    mainWraperBox.classList.toggle('active');

});

// START: Notification 

notificationBtn = document.getElementById('notification-btn');
notificationDropdown = document.getElementById('notification-dropdown');

notificationBtn.addEventListener('click', () => {
    notificationDropdown.classList.toggle('active');
});

// START: Sales Overview

var options = {
    series: [
        { name: 'Income', data: [400, 200, 300, 450, 250, 250, 800, 450, 550, 250, 350, 250] },
        { name: 'Expense', data: [400, 900, 0, 400, 350, 1100, 0, 250, 300, 400, 0, 450] }
    ],
    chart: {
        type: 'bar',
        height: 238,
        stacked: true,
        toolbar: { show: false },
        zoom: { enabled: false }
    },
    colors: ['#111827', '#f3f4f6'],
    plotOptions: {
        bar: {
            horizontal: false,
            columnWidth: '40%',
            borderRadius: 8,
            borderRadiusApplication: 'end',
            borderRadiusWhenStacked: 'last',
        },
    },
    dataLabels: { enabled: false },
    xaxis: {
        categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        axisBorder: { show: false },
        axisTicks: { show: false },
    },
    yaxis: {
        labels: {
            formatter: (val) => "$" + val,
            style: { colors: '#9ca3af', fontSize: '12px' }
        },
    },
    grid: {
        borderColor: '#f1f1f1',
        strokeDashArray: 4,
        xaxis: { lines: { show: false } },
        yaxis: { lines: { show: true } }
    },
    legend: { show: false },
    tooltip: {
        shared: false,
        intersect: false,
        custom: function ({ series, seriesIndex, dataPointIndex, w }) {
            const month = w.globals.labels[dataPointIndex];
            const income = series[0][dataPointIndex];
            const expense = series[1][dataPointIndex];

            return `
                <div class="custom-tooltip-box">
                    <div class="tooltip-header">${month} 2025</div>
                    <div class="tooltip-body">
                        <div class="tooltip-row">
                            <span>Income</span>
                            <span class="value">$${income.toLocaleString()}</span>
                        </div>
                        <div class="tooltip-row">
                            <span>Expense</span>
                            <span class="value">$${expense.toLocaleString()}</span>
                        </div>
                    </div>
                </div>
            `;
        }
    }
};

var chart = new ApexCharts(document.querySelector("#chart"), options);
chart.render();

// START: Course Overview

var options = {
    // These values represent the portions of the semi-circle
    series: [50, 20, 30],
    chart: {
        type: 'donut',
        height: 310,
    },
    labels: ['Files', 'System', 'Internship'],
    colors: ['#ff7c30', '#ffc48c', '#67bc6a'],
    plotOptions: {
        pie: {
            horizontal: false,
            columnWidth: '40%',
            borderRadius: 8,
            borderRadiusApplication: 'end',
            borderRadiusWhenStacked: 'last',
        },
        pie: {
            startAngle: -90,
            endAngle: 90,
            offsetY: 10,
            donut: {
                size: '75%',
                labels: {
                    show: true,
                    name: {
                        show: true,
                        fontSize: '14px',
                        color: '#8A8C91',
                        offsetY: -10
                    },
                    value: {
                        show: true,
                        fontSize: '40px',
                        fontWeight: 'medium',
                        color: '#0E0F14',
                        offsetY: 0,
                        formatter: function (val) {
                            return "487";
                        }
                    },
                    total: {
                        show: true,
                        label: 'Total',
                        color: '#888',
                        formatter: function (w) {
                            return "487";
                        }
                    }
                }
            }
        }
    },
    grid: {
        padding: {
            bottom: -80
        }
    },
    legend: {
        show: false
    },
    dataLabels: {
        enabled: false
    },
    stroke: {
        width: 3,
        colors: ['#fff'] // The white gaps between segments
    }
};
var chart = new ApexCharts(document.querySelector("#courseChart"), options);

chart.render();

// START: Progress Bar

document.addEventListener("DOMContentLoaded", () => {
    const progressFills = document.querySelectorAll('.progress-fill');
    setTimeout(() => {
        progressFills.forEach(fill => {
            const percentage = fill.getAttribute('data-percent');
            fill.style.width = percentage + '%';
        });
    }, 100);
});

