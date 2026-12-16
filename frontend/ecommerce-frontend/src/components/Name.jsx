
function Name(props) {
    return (
        <div className="name">
            <div className="box">
                <strong>Name: {props.name}</strong>
            </div>

            <div className="box">
                <strong>Marks: {props.marks}</strong>
            </div>
        </div>
    );
}

export default Name;
