function typ(val){
    txt1.value+=val
}
function res(){
    txt2.value=eval(txt1.value)
}
function del(){
    txt1.value = txt1.value.slice(0, -1);
}
function clea(){
    txt1.value = '';
    txt2.value = '';
}