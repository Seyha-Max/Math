    const name = document.getElementById("name");
    const btn = document.getElementById("btn");
    window.onscroll = function(){
    if(this.pageYOffset > 1){
        name.style.position = "fixed";
        name.style.top = "0";
    }else{
        name.style.position = "";
        name.style.top = "";
    }
}

// for Quadratic Equation Calculator
let delta;
let sqrt;
const bt = document.getElementById("btn");
function  error(){
    const a = document.getElementById("value1").value;
    const b = document.getElementById("value2").value;
    const c = document.getElementById("value3").value;
    try{
        if( a === "" || b === "" || c ===""){
            throw "<div class='error'>មេគុណ​ a b ឬ​ c មិនអាចទទេបានទេ</div>";
        }
    }catch(error){
        document.getElementById("result").innerHTML = `<div class='text-danger btn btn-light' id='error'>${error}</div>`;
        document.getElementById("error").style.fontFamily = "Battambang, cursive";
    }

}
bt.onclick = error;
function solve(){
    const a = document.getElementById("value1").value;
    const b = document.getElementById("value2").value;
    const c = document.getElementById("value3").value;
    delta = b*b - 4*a*c;
    sqrt = Math.sqrt(delta);
    let x1,x2;
    if(a === "" || b==="" || c===""){
        
        document.getElementById("result").innerHTML = "<div class='text-danger btn btn-light'​>មេគុណ​ a b ឬ​ c មិនអាចទទេបានទេ</div>";
    }else{

    if(a==0){
        x1 = -c/b
        document.getElementById("result").innerHTML = "<div class='btn btn-light​ text-start​'>X<sub>1</sub> ="+ ""+ x1 +"" +"</div>";
    }else{
        if(delta > 0){
        x1 = (-b - sqrt)/(2*a);
        x2 = (-b + sqrt)/(2*a);
        document.getElementById("result").innerHTML = "<div class='btn btn-light text-start'>X<sub>1</sub> ="+ ""+ x1 +"<br>"+"X<sub>2</sub> ="+ x2 +"</div>"
    }else if(delta == 0){
        x1 = x2 = -b/2*a;
        document.getElementById("result").innerHTML = "<div class='btn btn-light text-start'>X<sub>1</sub> = X<sub>2</sub> = "+ ""+ x1 +"" +"</div>"
    }else if(delta < 0){
        x1 = "សមីកាគ្មានឬស ឬ​​​ មានឬសក្នុងចំនួនកុំផ្លិច";
        document.getElementById("result").innerHTML = "<div class='btn btn-light text-start'>ចម្លើយ ="+ x1+ +"</div>"
        }
    }
    }

}
let check = false ;
function space(){
    if(check) return;
    const space = document.createElement("br");
    space.innerHTML = "<br>";
    const spaces = document.getElementById("space");
    spaces.append(space);
    check = true;
}
// for show the method to solve the Quadratic Equation Calculator
function reload(){
    // location.reload();
}
// let isCreated = false;
document.getElementById("Show").addEventListener("click" ,function(){
    // if(isCreated) return;
    const a = document.getElementById("value1").value*1;
    const b = document.getElementById("value2").value*1;
    const c = document.getElementById("value3").value*1;
    // let delta = Math.pow(b,2) - 4*a*c;
    // let sqrt = Math.sqrt(delta);
    const pelement = document.createElement("h5");
    // const marquee = document.createElement("marquee");
    const equaration = document.createElement("p");
    const divstep = document.createElement("div");
    divstep.id = "idstep";
    divstep.style.backgroundColor =  "lightgray";
    divstep.style.width = "100%";
    divstep.style.borderRadius = "10px";
    divstep.style.borderLeft = "solid blue 4px";
    divstep.style.padding = "1rem";
    const dicriminat = document.createElement("p");
    const step1 = document.createElement("p");
    const step2 = document.createElement("p");
    const step3 = document.createElement("p");
    const step4 = document.createElement("p");
    const step5 = document.createElement("p");
    dicriminat.innerHTML = "<div>ដំណាក់កាលនៃការដោះស្រាយសមីកាដឺក្រេទីពីរ</div>" ;
    divstep.appendChild(dicriminat);
    divstep.appendChild(step1);
    divstep.appendChild(step2);
    divstep.appendChild(step3);
    divstep.appendChild(step4);
    divstep.appendChild(step5);
    step1.innerHTML = "<div>1. គណនាដីសគ្រីមីណង់​ (Δ)​ = b<sup>2</sup> - 4ac</div>";
    step2.innerHTML = "<div>2. គណនា​ √Δ</div>";
    step3.innerHTML = "<div>3. គណនារោទិ៍ X<sub>1</sub> និង X<sub>2</sub> ដោយប្រើសមីការ​ X = (-b ± √Δ) / 2a</div>";
    step4.innerHTML = "<div>4. បញ្ចូលតម្លៃ a , b , c ទៅក្នុងសមីការដើម្បីរក X<sub>1</sub> និង X<sub>2</sub></div>";
    step5.innerHTML = "<div>5. សរសេរចម្លើយចុងក្រោយ</div>";
    // divstep.style.border = "solid gray 2px";

    if(a == "" || b == "" || c==""){
        equaration.innerHTML = "<div>មេគុណ​ a b ឬ​ c មិនអាចទទេបានទេ</div>";
    }else{
        if(a!==1 && b!==1 && c!==1){
            equaration.innerHTML = "<div>សមីការ : "+a+"X<sup>2</sup> "+"+"+" "+b+"X"+ "+"+ c +" = 0</div>";
        }else if(a === 1 && b!==1 && c!== 1){
            equaration.innerHTML = "<div>សមីការ : "+"X<sup>2</sup> "+"+"+" "+b+"X"+ "+"+ " "+ c +" = 0</div>";
        }else if(a!==1 && b===1 && c!==1){
            equaration.innerHTML = "<div>សមីការ : "+a+"X<sup>2</sup> "+"+"+" "+"X"+ "+"+ c +" = 0</div>";
        }else if(a!== 1 && b!==1 && c===1){
            equaration.innerHTML = "<div>សមីការ : "+a+"X<sup>2</sup> "+"+"+" "+b+"X"+ "+"+1+" = 0</div>";
        }else if(a===1 && b===1 && c!==1){
            equaration.innerHTML = "<div>សមីការ : "+"X<sup>2</sup> "+"+"+" "+"X"+ "+"+ c +" = 0</div>";
        }else if(a===1 && b!==1 && c===1){
            equaration.innerHTML = "<div>សមីការ : "+"X<sup>2</sup> "+"+"+" "+b+"X"+ "+"+" "+1+" = 0</div>";
        }else if(a!==1 && b===1 && c===1){
            equaration.innerHTML = "<div>សមីការ : "+a+"X<sup>2</sup> "+"+"+" "+"X"+ "+"+1+" = 0</div>";
        }else{
            equaration.innerHTML = "<div>សមីការ : "+"X<sup>2</sup> "+"+"+" "+"X"+ "+"+1+" = 0</div>";
        }
        pelement.innerHTML = "<div>លទ្ធផលនៃកាដោះស្រាយសមមីកាដឺក្រេទី2</div>"; 
        const parent = document.getElementById("rezult");
        const parentstep = document.getElementById("idstep");
        parent.append(pelement);
        parent.append(equaration);
        parent.append(divstep);
        // apply stylee to rezult
        parent.style.backgroundColor = "white";
        parent.style.padding = "1rem";
        parent.style.borderRadius = "10px";
        parent.style.borderLeft = "solid blue 5px"
        // isCreated = true;
        parentstep.appendChild(dicriminat);
        parentstep.appendChild(step1);
        parentstep.appendChild(step2);
        parentstep.appendChild(step3);
        parentstep.appendChild(step4);
        parentstep.appendChild(step5);
    }
    // dicriminat.innerHTML = "<div>Solution Steps </div>";
    // marquee.innerHTML = "why you betray me i have only love you";

    // remove element
    



});







