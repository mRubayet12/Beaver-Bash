import { useEffect, useState } from "react";
import Game from "./Game";

function App() {
	const [highscore, setHighscore] = useState(0);
	return (
		<div>
			<div>
				<Game highscore={highscore} setHighscore={setHighscore}></Game>
			</div>
			<div className="text-block">
				<h2>No internet</h2>
				<p style={{ marginBottom: "4px" }}>Try:</p>
				<ul style={{ marginTop: "0" }}>
					<li>Pressing Spacebar to launch the troubleshooter</li>
					<li>Hitting the beaver</li>
					<li>Reconnecting with nature</li>
				</ul>
				<p>ERR_INTERNET_DISCONNECTED</p>
			</div>
		</div>
	);
}

export default App;
