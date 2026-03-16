
const Products = (props) => {
    const {image1,image2,image3,image4,image5} = props.productcard
    return(
        <>
        <div className="images">
            <img src={image1} alt="Image1"/>
            <img src={image2} alt="Image2"/>
            <img src={image3} alt="Image3"/>
            <img src={image4} alt="Image4"/>
            <img src={image5} alt="Image5"/>

        </div>
        </>
    )
}

export default Products