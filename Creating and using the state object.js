import React from "react"
import ReactDOM from "react-dom"
class student extends React.Component{
    constructor(props){
            super(props)
            this.state={
                name:"zara",
                grade:7,
                favcolor:"pink",
                favsubject:"science"
            }
    }
    render() {
        return(
            <div>
                <h1>Student detail</h1>
                <p>My name is (this.state.name)</p>
                <p>I am in grade (this.state.grade)</p>
                <p>my favorite color is (this.state.favcolor)</p>
                <p>my favorite subject is (this.state.favsubject)</p>
            </div>
        );

    }

}
ReactDOM.render(<student/>,document.getElementById("root"))