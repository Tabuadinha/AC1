import { Component } from '@angular/core';
import { RouterOutlet } from "../../node_modules/@angular/router/router_module.d";

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  imports: [RouterOutlet]
})
export class AppComponent {
  noticias = [
    {
      titulo: 'Notícia 1',
      autor: 'Autor 1',
      data: '19/09/2025',
      conteudo: 'Conteúdo da notícia 1',
      curtidas: 0,
      comentarios: []
    },
    {
      titulo: 'Notícia 2',
      autor: 'Autor 2',
      data: '18/09/2025',
      conteudo: 'Conteúdo da notícia 2',
      curtidas: 0,
      comentarios: []
    },
    {
      titulo: 'Notícia 3',
      autor: 'Autor 3',
      data: '17/09/2025',
      conteudo: 'Conteúdo da notícia 3',
      curtidas: 0,
      comentarios: []
    }
  ];

  // Função para curtir
  curtir(noticia: any) {
    noticia.curtidas++;
  }
   // Função para adicionar comentário
  adicionarComentario(noticia: any, comentarioInput: HTMLInputElement) {
    const comentario = comentarioInput.value.trim();
    if (comentario) {
      noticia.comentarios.push(comentario);
      comentarioInput.value = '';
    }
  }
}
