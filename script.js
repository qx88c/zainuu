// Your exact letter text. No extra heading, sign-off, or decorative words are added.
const LETTER_TEXT = `ionno how to start but genuinely im so so grateful for uuu. i hope u know how much happiness u bring into my life, ur chotu chotu si yapaypayap, ur wuiuwiwuw, ur nose scrunches, ur cutu se smile, ur little expressions and all those tiny things that make u

i wish u could see urself through my eyes and see how perfect and gorjus u are, and how precious u are to me i wish u could see how much i adore every little thing about u and how even the smallest things u do end up making my day

i dua kro ki we are always happy and gujgigjg and get to celebrate ur birthdays zindagi bhar, inshallah i wanna see u achieve all the things u dream of, see u happy and proud of urself, and be there for all ur little and big milestones Allah tujhe un sab cheezon se durr rkhe which take away that cutu si pyari smile off ur pretty face may Allah always protect ur heart, give u endless sukoon and khair, and bless u with more happiness than u could ever imagine

i hope 19 treats u so so well, meri zainuuuu i hope u get all the love, happiness and little surprises u deserve and i hope u never forget how loved, appreciated and precious u are and how much i care and adore for u and i hope w stay just just like how we are rn we stay zindagi bhar

thankuu for existing, thankuu for being YOUUU and thankuu for being my favourite person to yap with

happy birthdayyyyy my cutuu

i love youuu zainuuu my cutuuu siii wifeyy`;
const letterContent = document.getElementById("letterContent");
if (letterContent) LETTER_TEXT.split("\n\n").forEach(text => { const p=document.createElement("p"); p.textContent=text; letterContent.appendChild(p); });
const layer=document.getElementById("petals");
const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function petal(){if(reduced||!layer)return;const el=document.createElement("span");el.className="petal";el.textContent="✿";el.style.left=Math.random()*100+"%";el.style.setProperty("--drift",(Math.random()*140-70)+"px");el.style.animationDuration=(9+Math.random()*7)+"s";layer.appendChild(el);setTimeout(()=>el.remove(),17000)}
if(!reduced){for(let i=0;i<9;i++)setTimeout(petal,i*500);setInterval(petal,1100)}
