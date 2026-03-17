function SearchBar(props) {
    return (
        <div className="search-container">
            <input 
                className="search-input"
                type="text" 
                placeholder="🔍 Išči aktivnosti po imenu / delu imena..." 
                value={props.searchQuery}
                onChange={(event) => props.setSearchQuery(event.target.value)}
            />
        </div>
    );
}

export default SearchBar;