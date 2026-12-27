function verif() {
        n=document.getElementById("n").value 
        
        if (alpha(n)==false || n.length==0 ) {
            alert("nom  invalide !!!")
            return false
        }

        cin=document.getElementById("cin").value
        if(!(cin.length==8 && numeric(cin)))
        {
        alert('cin invalide')
        return false
    
        }

        tel=document.getElementById("tel").value
        if(!(tel.length==8 && numeric(tel)))
        {
        alert('tel invalide')
        return false
    
        }

        nb=document.getElementById("personnes").value
        if(nb.length==0)
        {
        alert('saisir nb de personnes')
        return false
    
        }
    
    }



    function alpha(ch) {
            b=true
            i=0
            while (b && i<ch.length) {
                if (ch[i]>="a" && ch[i]<="z" || ch[i]==" ") {
                    i=i+1
                }
                else{
                    b=false
                }
            } 
            return b
        }

    function numeric(ch){i=0
        ok=true
        while(i<ch.length && ok){
            if(0<=ch[i] && ch[i]<=9){i++}
            else ok=false
        }
        return ok
    
    }
