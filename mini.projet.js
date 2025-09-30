const prompt = require("prompt-sync")()

let tabTache = [];
let id = 1;

//la fonction prends le numero de la fonctionnalité
function menu(){
let n= +prompt("\n=== To-Do List ===\n1. Afficher les tâches\n2. Ajouter une tâche\n3. Rechercher une tâche\n4. Modifier une tâche\n5. Supprimer une tâche\n6. Marquer une tâche comme terminée\n7. Afficher tâches terminées / en attente\n0. Quitter\n");
return n;
}

//fonction 1 : affichage des taches
function afficherTache(){
    if (tabTache.length == 0){
        console.log("aucune tache pour le moment");
    }else{
        for(tache of tabTache){
            console.log(`[${tache.id}] ${tache.titre} - ${tache.description} | Statut: ${tache.terminee ? " Terminée " : " En attente "}`);
        }
    }
}

//fonction 2 : ajouter une tache
function ajouterTache(){
    let titre = prompt("entrer le titre de la tache : ");
    let description = prompt("entrer la description de la tache : ");
    tabTache.push({id: id++ , titre , description , termine : false });
    console.log("tache ajoutée avec succès.");
}

//function 3 : Rechercher une tâche par titre
function rechercheTache(){
    let recherche = prompt("entrer le titre a rechercher : ");
    let resultat = tabTache.filter(t => t.titre.includes(recherche));
    console.log("resultat : ",resultat);
}

//fonction 4 : modifier une tache avec son ID
function modifierTache(){
    let indentifiant = +prompt("entrer l'ID de la tache a modifier : ");
    let tache = tabTache.find(t => t.id == indentifiant);
    if (tache){
        let newDescription = prompt("entrer une nouvelle description : ");
        tache.description = newDescription;
        console.log("la description a été modifiée ");
    }
}

//fonction 5 : supprimer une tache avec son ID 
function supprimerTache(){
    if(tabTache.length==0){
        console.log("aucune tache pour le moment ");
    }else {
    let identifiant = +prompt("entrer l'ID de la tache a supprimer : ");
    tabTache = tabTache.filter(t => t.id !== identifiant);
  console.log(" Tâche supprimée ! ");}
}

//fonction 6 : changer le statut d'une tache
function changerStatut(){

}

do{

switch(menu()){
    case 1 : 
    afficherTache();
    break;

    case 2 :
    ajouterTache();
    break;

    case 3 :
    rechercheTache();
    break;

    case 4 :
    modifierTache();
    break;

    case 5 :
    supprimerTache();
    break;

    case 6 :
    changerStatut();
    break;

    default : 
    console.log("ereeur");
    
}
}while(menu() < 7);