// Product Data
const productData = {
    whey: {
        main: { name: 'WHEY +100' },
        related: [
            { img: '../../assets/Image/vdo.gif' },
            { img: '../../assets/Image/gif.gif' },
            { img: '../../assets/Image/3.jpg' },
            { img: '../../assets/Image/4.jpg' },
             { img: '../../assets/Image/5.jpg' }
        ]
    },
    sachet: { main: { name: 'SACHET PRO', img: '' }, related: [{}, {}, {}, {}] },
    tablets: { main: { name: 'TABLET MAX', img: '' }, related: [{}, {}, {}, {}] },
    moctail: { main: { name: 'MOCTAIL BOMB', img: '' }, related: [{}, {}, {}, {}] },
    protein: { main: { name: 'ENERGY BAR', img: '' }, related: [{}, {}, {}, {}] }
};

// Tabs
const tabButtons = document.querySelectorAll('.tab-btn');
const productTitle = document.getElementById('productTitle');
const galleryTitle = document.getElementById('galleryTitle');
let currentCategory = 'whey'; // default category

tabButtons.forEach(btn => btn.addEventListener('click', e => {
    const cat = e.currentTarget.dataset.category;
    currentCategory = cat; // update current category
    tabButtons.forEach(b => b.classList.remove('active'));
    e.currentTarget.classList.add('active');
    productTitle.textContent = productData[cat].main.name;
    galleryTitle.textContent = productData[cat].main.name;
    updateGalleryImages();
}));

// Gallery
const items = document.querySelectorAll('.gallery-item');
const totalItems = items.length;
let currentIndex = 2;
let isAnimating = false;

const positions = [
    { x:-450, rotation:-35, scale:0., opacity:0.3, z:5 },
    { x:-280, rotation:-30, scale:0.75, opacity:0.6, z:2 },
    { x:0, rotation:0, scale:1, opacity:1, z:10 },
    { x:280, rotation:30, scale:0.75, opacity:0.6, z:2 },
    { x:450, rotation:35, scale:0., opacity:0.3, z:5 }
];

function updatePositions(){
    if(isAnimating) return; 
    isAnimating=true;
    items.forEach((item,index)=>{
        let pos = index - currentIndex;
        if(pos>2) pos-=totalItems;
        if(pos<-2) pos+=totalItems;
        pos = Math.max(-2,Math.min(2,pos));
        const pd = positions[pos+2];
        gsap.to(item,{x:pd.x, rotationY:pd.rotation, scale:pd.scale, opacity:pd.opacity, zIndex:pd.z, duration:0.9, ease:"power3.inOut"});
    });
    gsap.to('#current',{textContent: currentIndex+1, duration:0.6, snap:{textContent:1}});
    gsap.delayedCall(1,()=>{isAnimating=false;});
}

function nextItem(){ currentIndex=(currentIndex+1)%totalItems; updatePositions();}
function prevItem(){ currentIndex=(currentIndex-1+totalItems)%totalItems; updatePositions();}

// Drag & Touch
let isDragging=false, startX=0, currentX=0;
const track = document.querySelector('.gallery-track');
track.addEventListener('mousedown',e=>{isDragging=true; startX=e.clientX;});
document.addEventListener('mousemove',e=>{if(!isDragging) return; currentX=e.clientX-startX;});
document.addEventListener('mouseup',()=>{if(!isDragging) return; isDragging=false;
    if(currentX>100 && !isAnimating) prevItem(); else if(currentX<-100 && !isAnimating) nextItem();
    currentX=0;
});
track.addEventListener('touchstart',e=>{startX=e.touches[0].clientX;});
track.addEventListener('touchend',e=>{ const diff=startX-e.changedTouches[0].clientX;
    if(diff>50 && !isAnimating) nextItem(); else if(diff<-50 && !isAnimating) prevItem(); 
});

// Initialize
document.getElementById('total').textContent=totalItems;
updatePositions();

// Update gallery images based on currentCategory
function updateGalleryImages(){
    items.forEach((item, index) => {
        const imgSrc = productData[currentCategory].related[index % 4]?.img || productData[currentCategory].main.img;
        let img = item.querySelector('img');
        if(!img){
            img = document.createElement('img');
            item.appendChild(img);
        }
        img.src = imgSrc;
    });
}

// Set initial images
updateGalleryImages();
