class Aluno {

    #matricula; // atributo privato
    #curso;
    escola; // atributo publico
    

    setMatricula(matricula){
       this.#matricula = matricula;
    }
    getMatricula(){
      return this.#matricula;
    }
    setCurso(curso){
      this.#curso = curso;
   }
   getCurso(){
     return this.#curso;
   }
}
module.exports = Aluno;