
let menu = true;  
let resposta = 0;

while(menu == true) {

    resposta = Number(prompt("(1) Inserir produto\n(2) Listar produtos\n(3) Sair"));
    switch (resposta) {
        case 1:
        alert("Você escolheu adicionar um produto ")
        resposta = 0
        
            break;
        case 2 :
            alert("Você listar os produtos. ")
        resposta = 0
        
        case 3 :
       
         menu = false 
        
        break 
        default:
            alert("Você não escolheu um opção válida.")
            break;
    }
}