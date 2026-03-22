import {defineStore} from 'pinia'
export const useMenuStore=defineStore('menu',{
    state:()=>({
        menuList:[],
    }),
    actions:{
        setMenuList(list){
            this.menuList=list
        }
    }
})