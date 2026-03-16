

const Fourthcomp = (props) => {
    const {model,year,dealer,color} = props.car
    return(
        <>
            <div>{model}</div>
            <div>{year}</div>
            <div>{dealer}</div>
            <div>{color}</div>
        </>

    )
}

export default Fourthcomp