// ============================================
// GANGHWA YANGO SMELT ICE FISHING FESTIVAL
// Interactive JavaScript
// ============================================

/**
 * Download poster image
 */
function downloadPoster() {
    const posterImage = document.getElementById('posterImage');
    const posterSrc = posterImage.src;

    // Check if image exists
    if (!posterSrc || posterSrc.includes('data:') || posterSrc === '') {
        alert('포스터 이미지를 먼저 준비해주세요! 📸');
        return;
    }

    // Create a temporary link element
    const link = document.createElement('a');
    link.href = posterSrc;
    link.download = '강화_양오_빙어축제_포스터.png';

    // Trigger download
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Show success message
    showNotification('포스터 이미지가 다운로드되었습니다! 🎉');
}

/**
 * Download as 300cm x 220cm PDF
 */
async function downloadPDF() {
    const { jsPDF } = window.jspdf;
    const posterImage = document.getElementById('posterImage');

    if (!posterImage.complete) {
        alert('이미지가 로딩 중입니다. 잠시 후 다시 시도해주세요.');
        return;
    }

    showNotification('대형 PDF 생성 중입니다... 잠시만 기다려주세요! ⏳');

    try {
        // Create a canvas to draw the image
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        // Use the natural size of the image for high quality
        canvas.width = posterImage.naturalWidth;
        canvas.height = posterImage.naturalHeight;

        // Draw image to canvas
        ctx.drawImage(posterImage, 0, 0, canvas.width, canvas.height);

        // Calculate PDF dimensions (300cm x 220cm)
        // jsPDF uses mm by default. 300cm = 3000mm, 220cm = 2200mm
        const pdfWidth = 3000;
        const pdfHeight = 2200;

        // Create PDF with custom page size
        // orientation: landscape (l), unit: mm, format: [width, height]
        const pdf = new jsPDF({
            orientation: 'l',
            unit: 'mm',
            format: [pdfWidth, pdfHeight]
        });

        // Add image to PDF, stretching to fill the page
        const imgData = canvas.toDataURL('image/jpeg', 1.0);
        pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);

        // Save the PDF
        pdf.save('강화_양오_빙어축제_대형포스터(300x220cm).pdf');

        showNotification('PDF 다운로드가 완료되었습니다! 📄');

    } catch (error) {
        console.error('PDF generation failed:', error);
        alert('PDF 생성 중 오류가 발생했습니다.');
    }
}

/**
 * Download the entire card as PNG
 */
async function downloadCard() {
    const container = document.querySelector('.container');

    showNotification('카드 이미지를 생성 중입니다... 🎨');

    try {
        const canvas = await html2canvas(container, {
            scale: 2, // Higher quality
            backgroundColor: null, // Transparent background if possible
            logging: false,
            useCORS: true
        });

        const link = document.createElement('a');
        link.download = '강화_양오_빙어축제_카드.png';
        link.href = canvas.toDataURL('image/png');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        showNotification('카드 이미지가 저장되었습니다! 🖼️');
    } catch (error) {
        console.error('Card generation failed:', error);
        alert('이미지 생성 중 오류가 발생했습니다.');
    }
}

/**
 * Show notification message
 */
function showNotification(message) {
    // Check if notification already exists
    const existing = document.querySelector('.notification-toast');
    if (existing) {
        existing.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification-toast';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 1rem 2rem;
        border-radius: 16px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
        font-weight: 700;
        font-size: 1.1rem;
        z-index: 1000;
        animation: slideInRight 0.5s ease-out;
    `;

    // Add to body
    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease-out';
        setTimeout(() => {
            if (notification.parentNode) {
                document.body.removeChild(notification);
            }
        }, 500);
    }, 3000);
}

// Add animation keyframes dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

document.addEventListener('DOMContentLoaded', () => {
    console.log('🎣 강화 양오 빙어 축제 페이지가 로드되었습니다!');
});
