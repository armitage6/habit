

interface Props {
    point: number
}

export const Header = ({ point }: Props) => {
    return (
        <>
            <div className="header colors-black">
                <div className=" container-user">
                    <div className="container-info">
                        <div className="user">
                            <img src="./user.png" alt="" />
                            <span>Usuario</span>

                        </div>
                        <div className="points">
                            <img src="./ponts.png" alt="" />
                            <span>{point}</span>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}
