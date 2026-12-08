//バブルソートの実装をする

let array=[];
const bubbleSort =()=>
{
let count =0;
let array=[2,3,6,1,3];

console.log('配列の値：', array);
arrayCount=array.length;
for(i=0;i<=arrayCount;i++)
    
{
    for(k=0;k<=arrayCount;k++)
        
    {
     if(array[k]>array[k+1]){
        
        temp=array[k];
        array[k]=array[k+1];
        array[k+1]=temp;
        count++;
     }
    }
}
console.log('配列の値：', array);
console.log('並び替えた回数：',count );
}
bubbleSort();
