import style from "./UserInfo.module.css" ; 

function UserInfo({name , city , age}){
    return(
        <div className={style.card}>
            <p>Name:{name}</p>
            <p>City:{city}</p>
            <p>Age:{age}</p>
            

         </div>
    );
}

export default UserInfo ; 