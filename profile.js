const sections = [...document.querySelectorAll('main section')];
const names = ['Home','Story','Profile','How he plays','Charts','Highlights','Career','Contacts'];
const nav = document.querySelector('nav');
function render(){
  const index = Math.max(0,sections.findIndex(s => '#'+s.id === location.hash));
  sections.forEach((s,i) => {
    s.hidden = i !== index;
    if(i === index) nav.children[i].setAttribute('aria-current','page');
    else nav.children[i].removeAttribute('aria-current');
  });
  for(const [id,target] of [['prev',index-1],['next',index+1]]){
    const link = document.getElementById(id);
    link.setAttribute('aria-disabled', String(!sections[target]));
    if(sections[target]) link.href = '#'+sections[target].id;
    else link.removeAttribute('href');
  }
  document.querySelector('output').textContent = (index+1)+' / '+sections.length;
  document.querySelectorAll('.progress i').forEach((dot,i) => dot.classList.toggle('active', i === index));
  document.title = names[index]+' · Luis Saboia | AuraSport';
  nav.children[index].scrollIntoView({block:'nearest',inline:'nearest'});
  window.scrollTo(0,0);
}
window.addEventListener('hashchange', render);
render();
