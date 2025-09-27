const Pessoa = require('./Pessoa');
const IE = require('./IE/IEclss');

class PJ extends Pessoa{
   
    #cnpj;
    setCNPJ(cnpj){
      
      if(cnpj){
        if(cnpj.length < 18) {
         return false;
        }
        this.#cnpj = cnpj;
        return true;
      }else{
        return false;
      }
    }
    getCNPJ(){
      return this.#cnpj;
    }
   // sobre escrita do método setEmail
   setEmail(email) {
    if(email !== ''){
      if(email.includes('@')) {
        super.setEmail(email);
        return true;
      }
    }else{
      return false;
    }
  }

  #ie; 
  setIE(ie){
    if(ie instanceof IE){
      this.#ie = ie;
      ie.setPJ(this); // referencia cruzada
      return true;
    }else{
      return false;
    }
 }
 getIE(){
   return this.#ie;
 }

}
module.exports = PJ;
