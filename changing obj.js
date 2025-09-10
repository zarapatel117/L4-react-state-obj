import React from "react"
import ReactDOM from "react-dom"
class student extends React.Component{
    constuctor(group){
        super(props)
        this.state={
            name:"zara",
            age:"11",
            favcolor:"green",
            favsubject:"science"
        };
    }
    favcolor=() =>{
        this.setState({favcolor:"pink"});
    }
   render(){
    return(
        <div>
            <h1>student details</h1>
            <p>my name is (this.state.name)</p>
            <p>my age is (this.state.age)</p>
            <p>my favorite color is (this.state.favcolor)</p>
            <p>my favorite subject is (this.state.favsubject)</p>
            <button type = "button" onclick = {this.favcolor}>click me!</button>
        </div>
    );
    
   }

}
ReactDOM.render(<student/>,document.getElementById("root"))