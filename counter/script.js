var increase = document.querySelector('.button1')
var decrease = document.querySelector('.button2')
let no =  parseInt(document.querySelector('h1').innerHTML)
let x = 0

increase.addEventListener('click', function(){
    document.querySelector('h1').innerHTML = no + 1
    no++
    console.log(no)

    if( x == 0 ){   
        document.querySelector('div').style.border = '5px solid green'
        document.querySelector('h1').style.color = 'green'
        x + 1
        x++
       
    }
    else{
        document.querySelector('div').style.border = '5px solid green'
        document.querySelector('h1').style.color = 'green'
    }
        
})

decrease.addEventListener('click', function(){
    document.querySelector('h1').innerHTML =  no - 1
    no-- 
    console.log(no)

    
    if( x == 0){
        document.querySelector('div').style.border = '5px solid green'
        document.querySelector('h1').style.color = 'green'
        x - 1
        x--
    }
    else{
        document.querySelector('div').style.border = ' 5px solid red'
        document.querySelector('h1').style.color = 'red'
        
    }
})

