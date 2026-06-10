import hammerImg from "./assets/hammer-image.png";
import hammerHitImg from "./assets/hammer-hit-image.png";
import grndHole from "./assets/empty-hole.png";
import beaver from "./assets/beaver-pop.png";
import { useEffect, useState } from "react";

function Game(props) {
	const [pop, setPop] = useState(true);
	const [dep, setDep] = useState(false);
	const [hit, setHit] = useState(false);
	const [score, setScore] = useState(0);
	const [start, setStart] = useState(false);

	useEffect(() => {
		const detectKeyDown = (e) => {
			if (!start) {
				setScore(0);
				setStart(true);
			} else {
				if (e.key === " " && pop === true) {
					console.log("Hit");
					setHit(true);
					setTimeout(() => setHit(false), 100);
					let temp = score;
					setScore(temp + 1);
				} else if (e.key === " ") {
					console.log("Miss");
					setHit(true);
					setTimeout(() => setHit(false), 100);
					if (score > props.highscore) {
						props.setHighscore(score);
					}
					//setScore(0);
					setStart(false);
				}
			}
		};
		document.addEventListener("keydown", detectKeyDown);
		return () => {
			document.removeEventListener("keydown", detectKeyDown);
		};
	}, [pop]);

	useEffect(() => {
		const randomPopDelay = Math.random() * 1000 + 500;
		//const randomStayPopDelay = Math.random() * 400;

		const showTimeout = setTimeout(() => {
			setPop(true);

			setTimeout(() => {
				setPop(false);
				setDep(prev => !prev);
			}, 300);
		}, randomPopDelay);

		return () => clearTimeout(showTimeout);
	}, [dep]);

	return (
		<div className="game-block">
			<div className="score-block">
				<p>
					HI {props.highscore} {score}
				</p>
			</div>
			{start && (
				<div className="game">
					{!hit && (
						<img
							src={hammerImg}
							alt="Hammer image"
							width="50"
							margin="50px"
						></img>
					)}
					{hit && (
						<img
							src={hammerHitImg}
							alt="Hammer hit image"
							width="50"
							margin="100px"
						></img>
					)}
					<div className="pop">
						{!pop && (
							<img
								src={grndHole}
								alt="Empty Hole"
								width="50"
								margin="50px"
							></img>
						)}
						{pop && (
							<img
								src={beaver}
								alt="A beaver popped"
								width="50"
								margin="50px"
							></img>
						)}
					</div>
				</div>
			)}
			{!start && (
				<div className="game">
					<img
						src={hammerHitImg}
						alt="Hammer hit image"
						width="50"
						margin="100px"
					></img>
					<div className="pop">
						<img src={grndHole} alt="Empty Hole" width="50" margin="50px"></img>{" "}
					</div>
				</div>
			)}
		</div>
	);
}

export default Game;
