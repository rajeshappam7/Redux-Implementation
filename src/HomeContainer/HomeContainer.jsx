import { connect } from "react-redux";
import { addToCart } from "../Services/Actions/actions";
import Home from "../components/Home";

const mapStateToProps = state =>({})
const mapDispatchToProps = dispatch =>({
    addToCartHandler: data=>dispatch(addToCart(data))
})

export default connect(mapStateToProps,mapDispatchToProps)(Home); //Higher order function