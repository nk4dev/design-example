const buttonDesign = document.querySelector('button');
buttonDesign.addEventListener('click', openMapPage);
buttonDesign.style.cursor = 'pointer';
buttonDesign.style.backgroundColor = 'transparent';
buttonDesign.style.border = 'none';
buttonDesign.style.padding = '0';
buttonDesign.style.font = 'inherit';
buttonDesign.style.color = 'inherit';
buttonDesign.style.textDecoration = 'underline';
buttonDesign.style.transition = 'opacity 0.3s ease';

buttonDesign.addEventListener('mouseover', () => {
    buttonDesign.style.color = '#007BFF';
    buttonDesign.style.opacity = '0.7';
    buttonDesign.style.transition = 'opacity 0.3s ease, color 0.3s ease';
});

buttonDesign.addEventListener('mouseout', () => {
    buttonDesign.style.color = 'inherit';
    buttonDesign.style.opacity = '1';
    buttonDesign.style.transition = 'opacity 0.3s ease, color 0.3s ease';
});

function openMapPage() {
    const currentUrl = new URL(window.location.href);
    if (currentUrl.hostname === 'nknighta.me') {
        currentUrl.pathname = '/design-example/map';
    } else {
        currentUrl.pathname = '/map';
    }
    window.location.href = currentUrl.toString();
}