function add(){
    var a = document.getElementById('num1').value
    var b = document.getElementById('num2').value
    var c = parseInt(a) + parseInt(b)
    document.getElementById('Answer').innerHTML = "Answer :-      " + c;
    return false;
}

function sub(){
    var a = document.getElementById('num1').value
    var b = document.getElementById('num2').value
    var c = parseInt(a) - parseInt(b)
    document.getElementById('Answer').innerHTML = "Answer :-      " + c;
    return false;
}

function mul(){
    var a = document.getElementById('num1').value
    var b = document.getElementById('num2').value
    var c = parseInt(a) * parseInt(b)
    document.getElementById('Answer').innerHTML = "Answer :-      " + c;
    return false;
}

function div(){
    var a = document.getElementById('num1').value
    var b = document.getElementById('num2').value
    var c = parseInt(a) / parseInt(b)
    document.getElementById('Answer').innerHTML = "Answer :-      " + c;
    return false;
}