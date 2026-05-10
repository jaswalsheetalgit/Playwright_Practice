let str="sheetal jaswal";
let count=0;
let ch=str.split('');
//console.log(ch)

for(let i=0;i<ch.length;i++)
{
    count=1;
    for(let j=i+1;j<ch.length;j++)
    {
        if(ch[i]==ch[j] && ch[i]!=' ')
        {
            count++;
            ch[j]='0';
        }
    }
    if(count>1 && ch[i]!='0')
    {
        console.log(count+"  "+ch[i]);
    }
}