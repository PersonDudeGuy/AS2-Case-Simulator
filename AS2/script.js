let zoomMultiplier = 1.5;
let velX = 10;
let totalTrack = 0;
let done = false;
let caseWidth = VhToPx(20 * 1.5);   
let totalScreens = Math.ceil(100/PxToVw(caseWidth)) + 1;
//let totalWidth = VhToVw(150);
let totalWidth = PxToVw((caseWidth) * totalScreens);
let zoomTotal = totalWidth*zoomMultiplier;
let zoomWidth = (caseWidth)*zoomMultiplier;
let zoomTrack = 0;
let lefts = [];



function getStorage(name)
{
    return localStorage.getItem(name); 
}
function setStorage(name, value)
{
    localStorage.setItem(name, value);
}
function changeStorage(name, value)
{
    setStorage(name, Number(getStorage(name)) + value);
}

if(localStorage.getItem("rolls") == null)
{
    localStorage.setItem("rolls", 0);
}
if(localStorage.getItem("darkblue") == null)
{
    localStorage.setItem("darkblue", 0);
}
if(localStorage.getItem("pink") == null)
{
    localStorage.setItem("pink", 0);
}
if(localStorage.getItem("purple") == null)
{
    localStorage.setItem("purple", 0);
}
if(localStorage.getItem("red") == null){localStorage.setItem("red", 0);}
if(localStorage.getItem("yellow") == null){localStorage.setItem("yellow", 0);}

if(localStorage.getItem("darkblue shiny") == null){localStorage.setItem("darkblue shiny", 0);}
if(localStorage.getItem("pink shiny") == null){localStorage.setItem("pink shiny", 0);}
if(localStorage.getItem("purple shiny") == null){localStorage.setItem("purple shiny", 0);}
if(localStorage.getItem("red shiny") == null){localStorage.setItem("red shiny", 0);}
if(localStorage.getItem("yellow shiny") == null){localStorage.setItem("yellow shiny", 0);}






function setGlobalPosition(element, globalX, globalY) {
    element.style.position = 'absolute';
    
    // Find the parent container that is trapping the element
    const parent = element.offsetParent || document.body;
    const parentRect = parent.getBoundingClientRect();
    // Subtract the parent's position from your desired global position
    element.style.left = (globalX - parentRect.left) + 'px';
    element.style.top = (globalY - parentRect.top) + 'px';
}

//legendary, mythic, epic, rare, common
//rarityChances = [35, 25, 20, 12, 8];
let rarityChances = [4, 12, 24, 44, 100];
let rarityColors = ["yellow", "red", "pink", "purple", "darkblue"];
let images = [["images/aadLegendary1.webp"],["images/aadMythic1.webp", "images/aadMythic2.png"],["images/aadEpic1.webp"],["images/aadRare1.webp", "images/aadRare2.webp"],["images/aadCommon1.png", "images/aadCommon2.webp"]];
let shineImage = "images/shine.png";

function getRandomInt(min, max)
{
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function VhToVw(vh)
{
    return (vh * window.innerHeight) / window.innerWidth;
}

function VwToPx(vw)
{
    return(window.innerWidth*vw/100);
}   
function VhToPx(vh)
{
    return(window.innerHeight*vh/100);
}   

function PxToVw(px)
{
    return(px*100/window.innerWidth)
}

document.addEventListener("keydown", (event) => {
    /*if(event.key === "ArrowLeft")
    {
        totalTrack -= 1;
    }
    if(event.key === "ArrowRight")
    {
        totalTrack += 1;
    }*/
    if (event.key === " ")
    {
        
        if(done)
        {
            document.querySelector(".displayCase").remove();
            done = false;
            velX = 10;
        }
    }
});

document.addEventListener("mousedown", (event) => {

    
    if(done)
    {
        document.querySelector(".displayCase").remove();
        done = false;
        velX = 10;
    }
});

document.addEventListener("mousemove", (event) => {
    if(done)
    {
        const displayCase = document.querySelector(".displayCase");
        //display.style.transform = "translate: (-100%, -50%)";
        displayCase.style.transform = "translate(-50%, -50%)";
        displayCase.style.transform = displayCase.style.transform + `rotateY(${(event.clientX-window.innerWidth/2)/10}deg)`;
        displayCase.style.transform = displayCase.style.transform + `rotateX(${(event.clientY-window.innerHeight/2)/(-10)}deg)`;

        console.log(displayCase.style.transform);
    }
});


function chooseImage(element)
{
    let random = getRandomInt(1,100);
    let randomShiny = getRandomInt(1, 100);
    if(randomShiny <= 2)
    {
        randomShiny = 0;
    }
    else
    {
        randomShiny = 101;
    }
    let rarity = "grey";
    let image = "";
    for (let i = 0; i <= rarityChances.length; i++)
    {
        if(random <= rarityChances[i])
        {
            element.innerHTML = "";
            rarity = rarityColors[i];
            if(images[i].length > 0)
            {
                imageSource = images[i][getRandomInt(0, images[i].length - 1)];
                const img = document.createElement("img");
                img.src = imageSource;
                img.classList = "caseImage";
                if(randomShiny == 0)
                {
                    const shine = document.createElement("img");
                    shine.src = shineImage;
                    element.append(shine);
                    shine.style.width = "300px";
                    shine.style.position = "absolute";
                    shine.style.top = "0px";
                    shine.style.right = "0px";
                }
                
                element.append(img);
                element.dataset.imageSrc = imageSource;
                element.dataset.rarityColor = rarity;
                element.dataset.shine = randomShiny;
                document.querySelectorAll(".zoomObject").forEach(zoomObject => {
                    if(zoomObject.dataset.id == element.dataset.id)
                    {
                        zoomObject.innerHTML = "";
                        zoomObject.style.backgroundColor = rarity;
                        const zoomImg = document.createElement("img");
                        zoomImg.src = imageSource;
                        zoomImg.classList = "zoomImage";
                        zoomObject.append(zoomImg);
                        if(randomShiny == 0)
                        {
                            const zoomShine = document.createElement("img");
                            zoomShine.classList = "zoomShine";
                            zoomShine.src = shineImage;
                            zoomObject.append(zoomShine);
                            zoomShine.style.width = "390px";
                            zoomShine.style.position = "absolute";
                            zoomShine.style.top = "0px";
                            zoomShine.style.right = "0px";
                        }
                        
                    }
                });
            }
            break;
        }
    }
    element.style.backgroundColor = rarity;
    
}

function setUp()
{   
    for(let i = 0; i < totalScreens; i++)
    {
        const casea = document.createElement("div");
        casea.classList = "case";
        const container = document.getElementById("caseContainer");
        container.append(casea);
        /*gap = (window.innerWidth / casea.offsetWidth) - Math.round(window.innerWidth / casea.offsetWidth);
        gap = casea.offsetWidth * gap/5;*/
        //casea.dataset.id = gap + casea.offsetWidth;
        casea.dataset.id = i;
        casea.dataset.imageSrc = "";
        casea.dataset.done = "0";

        const zooma = document.createElement("div");
        zooma.classList = "zoomObject";
        const zoomContainer = document.getElementById("zoom");
        zoomContainer.append(zooma);
        /*gap = (window.innerWidth / casea.offsetWidth) - Math.round(window.innerWidth / casea.offsetWidth);
        gap = casea.offsetWidth * gap/5;*/
        //casea.dataset.id = gap + casea.offsetWidth;
        zooma.dataset.id = i;
        zooma.dataset.imageSrc = "";
        zooma.dataset.done = "0";
    }
    

    document.querySelectorAll(".zoomObject").forEach(element => {
        //element.dataset.left = String(((Number(element.dataset.id) * PxToVw(element.offsetWidth)) * PxToVw(caseWidth)));
        //+ PxToVw(element.offsetWidth/2));
        element.dataset.left = String(Number(element.dataset.id - 0) * PxToVw(zoomWidth));
    });
    document.querySelectorAll(".case").forEach(element => {
        //element.dataset.left = String(((Number(element.dataset.id) * PxToVw(element.offsetWidth)) * PxToVw(caseWidth)));
        //+ PxToVw(element.offsetWidth/2));
        chooseImage(element);
        element.dataset.left = String(Number(element.dataset.id) * PxToVw(caseWidth));
        element.dataset.rarityColor = "";
        lefts.push(Number(element.dataset.left) + (caseWidth/2) - (window.innerWidth/2));
    });
}

function frame()
{
    
    if(velX < 0)
    {
        done = true;
        velX = 0;
        const display = document.createElement("div");
        display.classList = "displayCase";
        const image = document.createElement("img");
        let imageSource = "";
        document.querySelectorAll(".case").forEach(element => {     
            let center = Number(element.dataset.left) + totalTrack;
            center = (center % totalWidth) - PxToVw(caseWidth/2);
            if(Math.abs(50 - (center)) < PxToVw(caseWidth/2))
            {
                imageSource = element.dataset.imageSrc;
                display.style.backgroundColor = element.dataset.rarityColor;
                if(element.dataset.shine == 0)
                {

                    const shine = document.createElement("img");
                    shine.src = shineImage;
                    display.append(shine);
                    shine.style.width = "500px";
                    shine.style.position = "absolute";
                    shine.style.top = "-150px";
                    shine.style.right = "-200px";
                    changeStorage(String(element.dataset.rarityColor) + " shiny", 1);
                    
                }
                localStorage.setItem("rolls", Number(localStorage.getItem("rolls")) + 1);
                changeStorage(element.dataset.rarityColor, 1);
                console.log(element.dataset.rarityColor);
            }
        });
        image.src = imageSource;
        image.classList = "displayImage";
        display.append(image);
        const container = document.getElementById("screen");
        container.append(display);
    }
    if(!done)
    {
        totalTrack += velX;
        zoomTrack = totalTrack * zoomMultiplier;
        velX -= 0.05;

        document.querySelectorAll(".case").forEach(element => {     
            let left = Number(element.dataset.left) + totalTrack;
            left = (left % totalWidth) - PxToVw(caseWidth/2);
            lefts[element.dataset.id] = element.getBoundingClientRect().left + caseWidth/2 - window.innerWidth/2;
            element.style.left = left + "vw";
            if(left > 100 + PxToVw(caseWidth/2))
            {
                if(element.dataset.done == "0")
                {
                    chooseImage(element);
                    element.dataset.done = "1";
                }
            }
            else if(left <= (0 + PxToVw(caseWidth/2)))
            {
                element.dataset.done = "0";
            }
            /*let distance = 100-(Math.abs(50 - (element.dataset.left)));
            let va1 = 0.5*distance;
            let va2 = 0.25*distance;
            element.style.height = `calc(clamp(${va2}vh, ${va2}vw, ${va1}vh) - 6px)`*/
        });

        document.querySelectorAll(".zoomObject").forEach(element => {   
            //let left = (Number((element.dataset.left)) + zoomTrack);
            //left = (left % (zoomTotal)) - PxToVw(zoomWidth/2);
            let left = (lefts[(element.dataset.id)] - zoomWidth/2) * zoomMultiplier + zoomWidth + window.innerWidth/2 - 6;
            //left = (left % (zoomTotal)) - PxToVw(zoomWidth/2);
            setGlobalPosition(element, left, window.innerHeight/2);
            /*let distance = 100-(Math.abs(50 - (element.dataset.left)));
            let va1 = 0.5*distance;
            let va2 = 0.25*distance;
            element.style.height = `calc(clamp(${va2}vh, ${va2}vw, ${va1}vh) - 6px)`*/
        });
    }
    requestAnimationFrame(frame);
}



setUp();
requestAnimationFrame(frame);
