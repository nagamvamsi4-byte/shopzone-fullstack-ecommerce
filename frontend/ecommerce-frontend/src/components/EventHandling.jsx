import '../css/EventHandling.css';
function EventHandling() {
    let cnt = 0;
    return (
        <div className="eventHandling">
            <button>+</button>
            <p>{cnt}</p>
            <button>-</button>
        </div>


    );
}
export default EventHandling;