//voice pronunciation
function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}
//vocubulary voice

// spinner function xode start
const spinnerId = document.getElementById("spinner");
const wordSection = document.getElementById("load-words");
const manageSpinner = (status) =>{
    if(status == true)
    {
        spinnerId.classList.remove("hidden");
        wordSection.classList.add("hidden")
    }
    else{
        wordSection.classList.remove("hidden");
       spinnerId.classList.add("hidden");
    }
};

// spinner function xode end



const loadLevel = () => {
    const url = "https://openapi.programming-hero.com/api/levels/all"
    fetch(url)
    .then(res => res.json())
    .then(data => {
        //console.log(data);
      
        displayLevel(data.data);
    })
}
const displayLevel = (levels) =>{
    //console.log(levels)
     //1. parent container
       const loadLevel = document.getElementById('load-level');
       loadLevel.innerHTML = "";
    for(let level of levels){
       // console.log(level);
       //2. create child
       const btnDiv = document.createElement('div');
       btnDiv.innerHTML=`
       <button id="lesson-btn-${level.level_no}"  onclick="loadLevelWord(${level.level_no})" class="btn btn-outline btn-primary lesson-btn">
       <i class="fa-solid fa-book-open"></i> Lesson-${level.level_no}
       </button>
       
       `;
       //3. append child
       loadLevel.appendChild(btnDiv);

    }
};
//function for removing active all class
const removeActiveClass = () =>{
    const removeBtn = document.querySelectorAll(".lesson-btn");
    removeBtn.forEach((btn) =>{
        btn.classList.remove("active")
    })
}


const loadLevelWord = (id) => {
    manageSpinner(true)
    const url = `https://openapi.programming-hero.com/api/level/${id}`;
    fetch(url)
    .then(res => res.json())
    .then(data => {
        //console.log(data.data)
        removeActiveClass(); //remove all active class
         const clickBtn = document.getElementById(`lesson-btn-${id}`);
         clickBtn.classList.add("active");
        displayLevelWord(data.data);
    })
}

const displayLevelWord = (words) =>{
    //console.log(words)
    //1. parent container
    const loadWordContainer = document.getElementById("load-words");
    loadWordContainer.innerHTML = "";
    //condition for empty lessons
    if(words.length == 0){
       loadWordContainer.innerHTML = `
        <div class="text-center col-span-full space-y-4 p-10">
         <img class="mx-auto" src="./assets/alert-error.png" alt="alert-error">
          <h2 class="font-bangla text-[rgba(121,113,107,1)]">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</h2>
          <h1 class="font-bangla font-medium text-4xl">নেক্সট Lesson এ যান</h1>

        </div>
       `;
       manageSpinner(false)
       return;
    }
    for(let word of words){
        //console.log(word);
        //2. create child
        const wordDiv = document.createElement("div");
        wordDiv.innerHTML = `
        <div class="card-body bg-white rounded-xl shadow-md text-center py-15 space-y-2 px-5">

        <h1 class="font-extrabold text-4xl">${word.word ? word.word : "শব্দ পাওয়া যায় নি"}</h1>
        <h2 class="text-xl">Meaning / Pronounciation</h2>
         <h2 class="font-semibold text-[25px] text-[#18181B] font-bangla">"${word.meaning ? word.meaning : "অর্থ পাওয়া যায় নি"} / ${word.pronunciation ? word.pronunciation : "উচ্চারণ পাওয়া যায় নি" }"</h2>

          <div class="flex justify-between items-center">
        <button onclick="loadWordDetails(${word.id})" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-circle-info"></i></button>
        <button onclick="pronounceWord('${word.word}')" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-volume-high"></i></button>
      </div>
        </div>                   
        `;

        //3. append child
        loadWordContainer.appendChild(wordDiv);
    }

    manageSpinner(false)
};

//function for load word details start
const loadWordDetails = async(id) =>{
    const url = `https://openapi.programming-hero.com/api/word/${id}`
    const res = await fetch(url)
    const wordDetails = await res.json()
    displayWordDetails(wordDetails.data)
};
//function for load word details end


const displaySynm = (arr) =>{
    const synmBtn = arr.map((el) => `<button class="btn bg-blue-100 gap-5">${el}</button>`);
    return synmBtn.join("");
}

//function for display word details start
const displayWordDetails = (details) =>{
   // console.log(details)
   const modalContainer = document.getElementById("modal-container");
   modalContainer.innerHTML=`
     <h1 class="text-4xl font-bold">${details.word}(<i class="fa-solid fa-microphone-lines"></i>:${details.pronunciation})</h1>
      <div>
           <h2 class="text-2xl font-bold">Meaning</h2>
      <p class="font-bangla">${details.meaning}</p>
      </div>
      
     <div>
       <h2 class="text-2xl font-bold">Example</h2>
      <p>${details.sentence}</p>
     </div>

      <h2 class="text-xl font-bold font-bangla">সমার্থক শব্দ গুলো</h2>
      <div class ="space-x-3"> ${displaySynm(details.synonyms)}</div>

      <button class="btn btn-primary">Complete Learning</button>
   
  `;
   document.getElementById(modal_details.showModal())
}


//function for display word details end

loadLevel();


//code for search vocubulary start
document.getElementById("btn-search").addEventListener("click", () =>{
    const inputSearch = document.getElementById("input-search");
   // console.log(inputSearch);
   const inputValue = inputSearch.value.trim().toLowerCase();
   //console.log(inputValue);
   const allwordsUrl = "https://openapi.programming-hero.com/api/words/all";
   fetch(allwordsUrl)
   .then(res => res.json())
   .then(data =>{
    //console.log(data.data)
    const allWordsContainer = data .data;
    const filterWords = allWordsContainer.filter((word) =>word.word.trim().toLowerCase().includes(inputValue));
    displayLevelWord(filterWords);
   })
});
//code for search vocubulary end