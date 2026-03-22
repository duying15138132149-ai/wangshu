export function loginData(data){
    return new Promise((resolve,reject)=>{
     setTimeout(()=>{
    const {username,password}=data
    if(password==='123456'){
        resolve({
        code:200,
        message:'登录成功',
        data:{
            token:'admin-token',
            name:'望舒',
        }
        })
    }else{
        reject({
            code:401,
            message:'账号或者密码错误',
        })
    }
},1000)
    })
}