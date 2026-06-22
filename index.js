// let liste = document.querySelectorAll('li');

// for(let i = 0; i < liste.length; i++){
//     liste[i].style.listStyle = 'none';
//     liste[i].textContent = (i+1)+ liste[i].textContent;
// }


// liste.forEach((incr,i)=>{
//     incr.style.listStyle = 'none';
//     incr.textContent = (i+1) + incr.textContent;
// });

// exo1.2

// const conteneur = document.getElementsByClassName('conteneur');
// for (let i= 1; i <= 10; i++){
//     const p = document.createElement('p');
//     p.textContent = 'Paragraphe' + i;
//     conteneur.textContent = p;
// }

//exo1.3

// const cellules = document.querySelectorAll('.tableau td');
// const couleurs = ['red', 'orange', 'yellow', 'green'];
// cellules.forEach((td, index) =>{
//     td.style.color = couleurs[index % couleurs.length];
// });

//exo1.4

// let liste = document.querySelectorAll('li');

// for(let i = 0; i < liste.length; i++){
//     if(i % 2 === 0){
//         liste[i].remove();
//     }
// }

//exo1.5

// const fruits = ["Pomme", "Banane", "Orange"];
// const ul = document.createElement('ul');
// for(let fruit of fruits){
//     const li = document.createElement('li');
//     li.textContent = fruit;
//     ul.appendChild(li);
// }
// document.getElementsByClassName('conteneur').appendChild(ul);

// exo3.3

// const li = document.querySelectorAll('li')[3];

// const suiv = li.nextElementSibling;

// li.before(suiv);

//exo3.4

// const p = document.querySelector('p');
// const suiv = p.nextElementSibling.remove();

//exo3.5

// const p = document.querySelector('p');
// const doub = p.cloneNode(true); // true c'est pour copier l'element sans ses enfants et false c'est avec
// p.before(doub);

//exo4.1

// const tab = [['Nom', 'Age'], ['Alice', 25],
// ['Bob', 30], ['lola', 45], ['luc', 45],['Anita', 24],];

// const tableau = document.createElement('table');

// tab.forEach((element,i)=>{
//     const tr = document.createElement('tr');
//     element.forEach((elem1)=>{
//         if(i === 0){
//             const th = document.createElement('th');
//             th.textContent = elem1;
//             tr.appendChild(th);
//             th.style.border = 'solid';
//         } else {
//             const td = document.createElement('td');
//             td.textContent = elem1;
//             tr.appendChild(td);
//             td.style.border = 'solid';
//         }
//     });
//     tableau.appendChild(tr);
// });

// tableau.style.border = 'solid';
// document.body.appendChild(tableau);
const tab = document.querySelector('table');
const nom = document.createElement('td');
nom.textContent = "aba";
const age = document.createElement('td');
age.textContent = "30";
const tr = document.createElement('tr');
tr.appendChild(nom);
tr.appendChild(age);
tab.appendChild(tr);

