import PessoaFisica from './pessoas/PF.js';
import PFDAO from './pessoas/DAOs/PFDAO.mjs';
import Endereco from './pessoas/Endereco.js';
import Telefone from './pessoas/Telefone.js';
import Titulo from './pessoas/Titulo.js';


const pf = new PessoaFisica();
pf.setNome("João da Silva");
pf.setEmail("joao.silva@teste.com.br");
pf.setCPF("987.654.321-00");


const end = new Endereco();
end.setLogradouro("Rua das Flores, 123");
end.setCep("01234-567");
pf.setEndereco(end);


const fone1 = new Telefone();                   
fone1.setDdd("11");                             
fone1.setNumero("98765-4321");                  
pf.addTelefone(fone1);                          

const fone2 = new Telefone();                   
fone2.setDdd("21");                             
fone2.setNumero("91234-5678");                  
pf.addTelefone(fone2);                          


const titulo = new Titulo();                    
titulo.setNumero('987654321');                  
titulo.setZona('34');                           
titulo.setSecao('678');                        
pf.setTitulo(titulo);                           


const pfDAO = new PFDAO(pf);                   

var jsonPF = pfDAO.toJSON();                    
pfDAO.saveJSON();                              

console.log("Objeto JSON gerado:");
console.log(jsonPF);                            

console.log("\nString JSON salva:");
console.log(JSON.stringify(jsonPF));            

console.log("\nDados recuperados do localStorage:");
console.log(pfDAO.recoveryJSON());        