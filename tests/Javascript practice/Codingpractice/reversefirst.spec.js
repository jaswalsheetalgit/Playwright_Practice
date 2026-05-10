let str="sheetal jaswal";
let reverse="";
let ch=str.split(" ");

for(let i=0;i<ch.length;i++)
{
let words=ch[i];
let newstr="";

for(let j=0;j<words.length;j++)
{
    let ch=words.charAt(j);
    newstr=ch+newstr+"";
}
reverse=reverse+newstr+" ";

}
console.log(reverse);