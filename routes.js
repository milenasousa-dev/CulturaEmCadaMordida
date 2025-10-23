const logger = require("./middlewares/logger");
const path = require("path");
const povosData = require("./povosData");
const VIEWS_ROOT = path.join(__dirname, 'views');

module.exports = function (app) {
  app.addRoute("/", {
    get: (req, res) => {
      res.sendFile("index.html", { root: VIEWS_ROOT });
    },
  });

// Rota para a lista de Povos
  app.addRoute("/povos", {
    get: (req, res) => {
      logger(req, res, () => {});
      // Converte o objeto de povos em um array para facilitar a iteração no EJS
      const povosArray = Object.values(povosData); 

      // Renderiza a view EJS, passando os dados
      // Assuma que a view está em 'views/povos.ejs'
      res.render("povos", { 
        povos: povosArray,
        title: "Lista de Povos",
        // Passamos a URL base da imagem, como feito no servlet (e.g., 'imagem/')
        imageBasePath: 'imagem/' 
      });
    },
  });

  // Rota para a lista de Receitas
  app.addRoute("/receitas", {
    get: (req, res) => {
      logger(req, res, () => {});
      
      // 1. Extrair todas as receitas de todos os povos em um único array
      const todasReceitas = Object.values(povosData).flatMap(povo => 
        povo.receitas.map(receita => ({
          ...receita,
          nomePovo: povo.nome // Adiciona o nome do povo a cada receita
        }))
      );

      // Renderiza a view EJS, passando os dados
      // Assuma que a view está em 'views/receitas.ejs'
      res.render("receitas", { 
        receitas: todasReceitas,
        title: "Lista de Receitas",
        imageBasePath: 'imagem/'
      });
    },
  });
 
  app.addRoute("/sobre", {
    get: (req, res) => {
      logger(req, res, () => {});
      res.sendFile("sobre.html", { root: VIEWS_ROOT });
    },
  });

  app.addRoute("/livro", {
    get: (req, res) => {
      logger(req, res, () => {});
      res.sendFile("livro.html", { root: VIEWS_ROOT });
    },
  });


};
