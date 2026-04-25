function Bank(){
    this.amount=1000;
    this.balance=()=>{
        document.getElementById("abc").innerHTML="Account Balance is" +this.amount
    }
    this.withdraw=(amt1)=>{
        let amt=parseInt(amt1)
        if(amt<=this.amount){
            document.getElementById("abc").innerHTML=amt+" Withdrawn successfully..."
            this.amount-=amt;        
        }else{
            document.getElementById("abc").innerHTML='Insufficient Account Balance'
        }
    }
    this.deposit=(amt2)=>{
         let amt=parseInt(amt2)
        this.amount+=amt
            document.getElementById("abc").innerHTML=amt+" successfully deposited"
    }
}
var b1=new Bank()