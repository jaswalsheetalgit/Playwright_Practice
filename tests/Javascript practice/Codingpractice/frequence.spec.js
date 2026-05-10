let str="sheetal jaswal";

let ch= str.split('');
let freq=new Array(ch.length).fill(0);
console.log(freq);
let count=0;

for(let i=0;i<ch.length;i++)
{
    freq[i]=1;
    for(let j=i+1;j<ch.length;j++)
    {
        if(ch[i]==ch[j] && ch[i]!=' ')
        {
            freq[i]++;
            ch[j]='0';
        }
    }
}
for(let i=0;i<ch.length;i++)
{
    if(ch[i]!='0' && ch[i]!=' ')
    {
        console.log(ch[i]+" "+freq[i]);
    }
}
 