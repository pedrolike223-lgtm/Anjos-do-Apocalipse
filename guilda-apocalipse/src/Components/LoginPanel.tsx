import { useState } from "react"

export default function LoginPanel(){

    const [name, setName] = useState("")
    const [logged, setLogged] = useState(false)

    const entrar = ()=>{

        if(!name) return

        localStorage.setItem(
            "guerreiro",
            name
        )

        setLogged(true)

    }

    if(logged){

        return(

            <div className="login-success panel">

                <h2>
                    Bem-vindo, {name}
                </h2>

                <p>
                    O portal da guilda foi liberado.
                </p>

            </div>

        )

    }

    return(

        <div className="login-panel panel">

            <h2>ACESSO DA GUILDA</h2>

            <input
                type="text"
                placeholder="Nome do guerreiro"
                value={name}
                onChange={(e)=>
                    setName(e.target.value)
                }
            />

            <input
                type="password"
                placeholder="Senha secreta"
            />

            <button onClick={entrar}>
                ENTRAR NO REINO
            </button>

        </div>

    )

}