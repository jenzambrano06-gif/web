function connectPhotoUpload(inputId, previewId, placeholderId) {
  const input=document.getElementById(inputId);
  const preview=document.getElementById(previewId);
  const placeholder=document.getElementById(placeholderId);
  input.addEventListener("change",()=>{
    const file=input.files&&input.files[0];
    if(!file)return;
    if(!file.type.startsWith("image/")){alert("Please choose an image file.");return;}
    const reader=new FileReader();
    reader.onload=e=>{preview.src=e.target.result;preview.style.display="block";placeholder.style.display="none";placeholder.classList.remove("show");};
    reader.readAsDataURL(file);
  });
}

document.getElementById("openLetter").addEventListener("click",()=>{
  const intro=document.getElementById("envelopeIntro");
  const letter=document.getElementById("mainLetter");
  intro.classList.add("opened");
  setTimeout(()=>{
    intro.style.display="none";
    letter.hidden=false;
    letter.classList.add("reveal");
    letter.scrollIntoView({behavior:"smooth",block:"start"});
  },650);
});
document.getElementById("surpriseButton").addEventListener("click",function(){
  const secret=document.getElementById("secret");
  secret.classList.toggle("show");
  this.textContent=secret.classList.contains("show")?"Sending you hugs & good luck ♡":"Open your little reminder ✧";
  if(secret.classList.contains("show")){
    const pieces=["♡","✿","✨","💗","⚙️"];
    for(let i=0;i<28;i++){
      const el=document.createElement("span");el.className="confetti";
      el.textContent=pieces[Math.floor(Math.random()*pieces.length)];
      el.style.left=Math.random()*100+"vw";
      el.style.fontSize=(13+Math.random()*16)+"px";
      el.style.animationDuration=(2+Math.random()*1.5)+"s";
      document.body.appendChild(el);setTimeout(()=>el.remove(),3800);
    }
  }
});

/* If pic.jpg is missing, fall back to the placeholder box */
[["photoPreview","photoPlaceholder"],["senderPreview","senderPlaceholder"]].forEach(([i,p])=>{
  const img=document.getElementById(i), ph=document.getElementById(p);
  img.addEventListener("error",()=>{img.style.display="none";ph.classList.add("show");});
});
