
import Aluno from './pessoas/Aluno.js';            
import AlunoDAO from './pessoas/DAOs/AlunoDAO.mjs';      
import Endereco from './pessoas/Endereco.js';      
import Telefone from './pessoas/Telefone.js';      
import Titulo from './pessoas/Titulo.js';          

const aluno = new Aluno();                  
aluno.setNome("Maria da Silva");            
aluno.setEmail("maria.silva@aluno.ifb.edu.br"); 
aluno.setCPF("123.456.789-00");             
aluno.setMatricula("20230101");             
aluno.setCurso("Engenharia de Software");   

const end = new Endereco();                 
end.setLogradouro("Quadra 20 Conjunto A");  
end.setCep("71234-567");                    
aluno.setEndereco(end);                     

const fone = new Telefone();                
fone.setDdd("61");                         
fone.setNumero("98888-7777");             
aluno.addTelefone(fone);                    

const fone2 = new Telefone();             
fone2.setDdd("61");                         
fone2.setNumero("99999-0000");              
aluno.addTelefone(fone2);                   


const titulo = new Titulo(); 
titulo.setNumero('123456789'); 
titulo.setZona('12');
titulo.setSecao('345');
aluno.setTitulo(titulo);

const alunoDAO = new AlunoDAO(aluno);

var jsonAluno = alunoDAO.toJSON();
alunoDAO.saveJSON();

console.log("Objeto JSON gerado:");
console.log(jsonAluno);                    

console.log("\nString JSON salva:");
console.log(JSON.stringify(jsonAluno));

console.log("\nDados recuperados do localStorage:");
console.log(alunoDAO.recoveryJSON());