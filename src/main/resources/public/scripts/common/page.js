 //加载DOM之后处理页面高度
function get_dom(e){
    return document.getElementById(e);
}
function set_height(){
    var pc_height=window.innerHeight;
    pc_height=pc_height-132;
    get_dom('first_side_right').style.height=(pc_height-31)+'px';
    get_dom('second_side_right').style.height=pc_height+'px';
    get_dom('four_side_right').style.height=pc_height+'px';
    get_dom('sixth_side_right').style.height=pc_height+'px';
    get_dom('seventh_side_right').style.height=pc_height+'px';
    get_dom('eighth_side_right').style.height=pc_height+'px';
    get_dom('third_side_right').style.height=(pc_height-15)+'px';
    get_dom('fifth_side_right').style.height=(pc_height-15)+'px';
}
set_height();
//改变窗口大小时调整页面尺寸
window.onresize=function(){
    set_height();
    var width=$('#third_side_right').width()-35;
    $('.edui-container,.edui-editor-body').width(width);
    $('#myEditor').width(width-20);
}
//重写JS原生alert函数
window.alert=function(e){
    $('#can').load('./alert/alert_error.html',function(){
        $('#error_info').text(' '+e);
        $('.opacity_bg').show();
    });
}

