import { useEffect, useRef, useState } from "react"
import { Pokemoncards } from "./Pokemoncards"
import  pokemoneLogo  from "../image/pokemon.png"
import  redImg  from "../image/2.svg"


export const Pokemon = () => {
	const [pokemon, setpokemon] = useState([])
	const [loading, setLoading] = useState(true)
	const [error, setError] = useState(null)
	const [search, setsearch] = useState("")
	const searchRef = useRef(null);
	const [isAtTop, setIsAtTop] = useState(false);

	const Api = "https://pokeapi.co/api/v2/pokemon?limit=50&offset=0"

	// Fetch Api 
	const fetchPokemon = async () => {
		try {
			const res = await fetch(Api)
			const data = await res.json()

			const detailedPokemon = data.results.map(async (currPokemon) => {
				const res = await fetch(currPokemon.url)
				const data = await res.json()

				return data;
			});

			const pokemonData = await Promise.all(detailedPokemon)
			console.log(pokemonData);
			setpokemon(pokemonData)
			setLoading(false)

		} catch (error) {
			console.log(error);
			setLoading(false)
			setError(error)
		}
	}

	useEffect(() => {
		fetchPokemon();
	}, [])

	// Search method 
	const searchData = pokemon.filter((currpokemon) => currpokemon.name.toLowerCase().includes(search.toLowerCase()))

	// 20 Cards display method
	const displayedPokemon = search.length > 0 ? searchData : searchData.slice(0, 20)

	// Search bar baground effect method 
	useEffect(() => {
		const handleScroll = () => {
			if (!searchRef.current) return;

			const topPosition = searchRef.current.getBoundingClientRect().top;

			setIsAtTop(topPosition <= 0);
		};

		window.addEventListener("scroll", handleScroll);

		return () => window.removeEventListener("scroll", handleScroll);
	}, []);



	if (loading) {
		return (
			<div className="loader-wrapper">
				<div className="loader-circle"></div>
				<div className="loader-text">Loading...</div>
			</div>
		)
	}
	if (error) {
		return (
			<div>
				<h1>{error.message}</h1>
			</div>
		)
	}


	return (
		<>
			<section className="main_container">

				<header className="logo-cnt">

					<div className="image">
						<img src={pokemoneLogo} alt="pokemon" />
					</div>
					<div className="redimg">
						<img src={redImg} alt="red-img" width="200px" />
					</div>


				</header>



				<div
					ref={searchRef}
					className={`search-container ${isAtTop ? "active" : ""}`}>
					<input
						className="search_bar"
						type="text"
						placeholder="Search..."
						value={search}
						onChange={(e) => setsearch(e.target.value)}
					/>
				</div>

				<div className="cards-cnt">
					<ul className="cards">{
						displayedPokemon.map((currPokemon) => {
							return <Pokemoncards key={currPokemon.id} pokemonData={currPokemon} />
						})
					}</ul>
				</div>
			</section>
		</>
	)
}