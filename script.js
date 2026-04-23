
// 初始化上传图片
const uploadInput = document.getElementById('template-upload');
const previewArea = document.getElementById('template-preview');
const imagePreview = document.getElementById('image-preview');
const fileInfo = document.querySelector('.file-info');

uploadInput.addEventListener('change', (e) => {
    const files = e.target.files;
    if (files.length > 0) {
        fileInfo.textContent = `已选择 ${files.length} 张文件`;
        imagePreview.innerHTML = '';  // 清空现有预览
        Array.from(files).forEach(file => {
            const reader = new FileReader();
            reader.onload = function(event) {
                const img = new Image();
                img.src = event.target.result;
                img.style.width = "100px";
                img.style.height = "100px";
                img.style.objectFit = "cover";
                img.style.borderRadius = "8px";
                imagePreview.appendChild(img);
            };
            reader.readAsDataURL(file);
        });
    }
});

// 获取输入框的值并生成预览
const generateButton = document.getElementById('generate-button');
generateButton.addEventListener('click', () => {
    const date = document.getElementById('event-date').value;
    const description = document.getElementById('event-description').value;
    const brandColor = document.getElementById('brand-color').value;

    const textOverlay = document.createElement('div');
    textOverlay.style.position = 'absolute';
    textOverlay.style.top = '50px';
    textOverlay.style.left = '20px';
    textOverlay.style.color = brandColor;
    textOverlay.style.fontSize = '24px';
    textOverlay.innerHTML = `${date} <br> ${description}`;

    previewArea.appendChild(textOverlay);
});

// 生成直播主题
const marketingNodeInput = document.getElementById('marketing-node');
const generateThemeButton = document.getElementById('generate-theme');
const generatedThemeDiv = document.getElementById('generated-theme');

generateThemeButton.addEventListener('click', () => {
    const marketingNode = marketingNodeInput.value.trim().toLowerCase();
    let generatedTheme = '';

    // 根据营销节点生成主题
    if (marketingNode === '母亲节') {
        generatedTheme = 'PLUS母亲节抢先购';
    } else if (marketingNode === '双11') {
        generatedTheme = 'PLUS双11狂欢节';
    } else if (marketingNode === '黑五') {
        generatedTheme = 'PLUS黑五疯狂折扣';
    } else {
        generatedTheme = `PLUS ${marketingNode} 直播专场`;
    }

    generatedThemeDiv.textContent = `推荐直播主题: ${generatedTheme}`;
});
