document.addEventListener('DOMContentLoaded', async function(){
    if(window.electronAPI){
        try {
            const jarData = await window.electronAPI.getJarData();
            showJars(jarData);
        } catch (error) {
            console.error('Get Jar data error.', error);
        }
    } else {
        console.error('Unable to use electronAPI.');
    }
});

function showJars(jarData){
    const jarContainer = document.getElementById("jar-item-container");
    const defaultIcon = `<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"64\" height=\"64\" viewBox=\"0 0 64 64\"> <rect x=\"0\" y=\"0\" width=\"64\" height=\"64\" rx = \"8\"fill=\"#4CAF50\" /> </svg>`;
    const defaultName = "Unnamed Jar";
    const defaultDescription = "Unknown description";
    if(jarContainer && jarData.jars){
        jarContainer.innerHTML = jarData.jars.map(item => 
            `<div class="jar-item">
                <div class = "item-icon">${item.icon ? item.icon : defaultIcon}</div>
                <div class = "item-name-container">
                    <h4>${item.name ? item.name : defaultName}</h4>
                    <p>${item.description ? item.description : defaultDescription}</p>
                </div>
                <button class = "${item.local_path ? "btn-launch" : "btn-launch-unavailable"}">Launch</button>
                <button class = "${item.repo ? "btn-download" : "btn-download-unavailable"}">Download</button>
            </div>`
        ).join("\n");
    }
}
