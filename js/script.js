
$(document).ready(function () {
  const roles = [
    "Estudante de Análise e Desenvolvimento de Sistemas",
    "Técnico em Informática"
  ];
  
  let index = 0;
  const roleText = $("#role-text");

  setInterval(() => {
    // fade out
    roleText.addClass("fade-out");
    
    setTimeout(() => {
      // troca o texto
      index = (index + 1) % roles.length;
      roleText.text(roles[index]);
      
      // fade in
      roleText.removeClass("fade-out").addClass("fade-in");
      
      setTimeout(() => {
        roleText.removeClass("fade-in");
      }, 800);
    }, 800);
    
  }, 3000); 
});

$(function() {
  const card = $('.portfolio-card');

  // Fade in ao carregar a página
  if(card.length){
    setTimeout(() => {
      card.addClass('visible');
    }, 10); // pequeno delay para garantir que o browser renderizou
  }

  // Fade out ao clicar nas setas
  $('.arrow').click(function(e) {
    e.preventDefault();
    const link = $(this).attr('href');

    if(card.length){
      card.removeClass('visible').addClass('fade-out');
    }

    setTimeout(() => {
      window.location.href = link;
    }, 500); // deve bater com o transition
  });
});
