export default function Hud(){

    return(

        <div className="hud">

            <div className="hud-box">

                <span>HP</span>

                <div className="hud-bar">

                    <div className="hud-fill hp"></div>

                </div>

            </div>

            <div className="hud-box">

                <span>MANA</span>

                <div className="hud-bar">

                    <div className="hud-fill mana"></div>

                </div>

            </div>

            <div className="hud-box">

                <span>XP</span>

                <div className="hud-bar">

                    <div className="hud-fill xp"></div>

                </div>

            </div>

        </div>

    )

}