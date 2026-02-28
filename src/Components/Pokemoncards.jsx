export const Pokemoncards = ({ pokemonData }) => {
	return (<>
		<div className="card-wrapper">


			<li className="pokemon-card">

				<figure >
					<img className="pokemon_images" src={pokemonData.sprites.other.dream_world.front_default} alt={pokemonData.name} />
				</figure>
				<div className="name">
					<h4 className="pokemon_name">{pokemonData.name}</h4>
				</div>

				<div className="type_cnt">
					<p className="pokemon_type">
						{pokemonData.types.map((currtype) => currtype.type.name).join(",  ")}
					</p>
				</div>
				<div className="info-cnt">


					<div className="three-col">
						<p className="pokemon_info">
							<span>Height: </span>{pokemonData.height}
						</p>
						<p className="pokemon_info">
							<span>Weight: </span>{pokemonData.weight}
						</p>
						<p className="pokemon_info">
							<span>Speed: </span>{pokemonData.stats[5].base_stat}
						</p>

						<p className="pokemon_info2">
							{pokemonData.abilities.map((currAbility) => currAbility.ability.name).slice(0, 1).join(",  ")}
							<span>Abilities: </span>
						</p>

						<p className="pokemon_info2">
							{pokemonData.base_experience}<span>Experience: </span>
						</p>
						<p className="pokemon_info2">
							{pokemonData.stats[1].base_stat}<span>Attack: </span>
						</p>

					</div>
				</div>
			</li>
		</div>
	</>)
}