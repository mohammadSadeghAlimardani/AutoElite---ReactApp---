import { Form } from "react-router-dom";

const SearchForm = (props) => {
    const { handleSearchForm, searchTerm } = props;
    return (
        <div className="search-form">
            <div className="section-center search-form-center">
                <h2 className="section-title">search specific car</h2>
                <Form className="form" onSubmit={handleSearchForm}>
                    <input
                        type="search"
                        name="search"
                        defaultValue={searchTerm}
                    />
                    <button className="btn btn-success" type="submit">
                        search
                    </button>
                </Form>
            </div>
        </div>
    );
};

export default SearchForm;
