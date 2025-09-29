import React, { Component } from "react";
import Newsitom from "./Newsitom";
import Spinner from "./Spinner";
import PropTypes from "prop-types";
import { useLocation } from "react-router-dom";

export class News extends Component {
  static defaultProps = {
    pageSize: 10,  
    category: "general",
  };
  static propTypes = {
    pageSize: PropTypes.number,
    category: PropTypes.string,
  };

  constructor() {
    super();
    this.state = { Articals: [], loading: false, page: 1 };
  }
  async componentDidMount() {
    console.log("Working");
    let URL = `https://newsapi.org/v2/top-headlines?country=us&category=${this.props.category}&apiKey=a78fff766edd4a319588e15834ef42dc&page=1&pageSize=${this.props.pageSize}`;
    this.setState({ loading: true });

    let data = await fetch(URL);
    let Parsdata = await data.json();
    console.log(Parsdata);

    this.setState({
      Articals: Parsdata.articles,
      totalResults: Parsdata.totalResults,
      loading: false,
    });
    console.log("CATE", this.props.category);
  }

  async componentDidUpdate(prevProps) {
    if (prevProps.category !== this.props.category) {
      this.setState({ loading: true, page: 1 });
      let URL = `https://newsapi.org/v2/top-headlines?country=us&category=${this.props.category}&apiKey=a78fff766edd4a319588e15834ef42dc&page=1&pageSize=${this.props.pageSize}`;

      let data = await fetch(URL);
      let Parsdata = await data.json();

      this.setState({
        Articals: Parsdata.articles,
        totalResults: Parsdata.totalResults,
        loading: false,
      });
    }
  }

  handlepreclick = async () => {
    console.log("pre");

    let URL = `https://newsapi.org/v2/top-headlines?country=us&category=${
      this.props.category
    }&apiKey=a78fff766edd4a319588e15834ef42dc&page=${
      this.state.page - 1
    }&pageSize=${this.props.pageSize}`;
    this.setState({ loading: true });

    let data = await fetch(URL);
    let Parsdata = await data.json();

    this.setState({
      page: this.state.page - 1,
      Articals: Parsdata.articles,
      loading: false,
    });
  };

  handlenextclick = async () => {
    console.log("next");

    if (!(this.state.page + 1 > Math.ceil(this.state.totalResults / 8))) {
      let URL = `https://newsapi.org/v2/top-headlines?country=us&category=${
        this.props.category
      }&apiKey=a78fff766edd4a319588e15834ef42dc&page=${
        this.state.page + 1
      }&pageSize=${this.props.pageSize}`;
      this.setState({ loading: true });
      let data = await fetch(URL);
      let Parsdata = await data.json();
      // console.log(Parsdata);

      this.setState({
        page: this.state.page + 1,
        Articals: Parsdata.articles,
        loading: false,
      });
    }
  };
  render() {
    return (
      <div className="container my-4">
        <h1 className="text-center">News Component</h1>
        {this.state.loading && <Spinner />}
        <div className="row my-4">
          {!this.state.loading &&
            this.state.Articals.map((element) => {
              return (
                <div className="col-md-4 my-4 " key={element.url}>
                  <Newsitom
                    title={element.title}
                    Disc={element.description}
                    ImgUrl={element.urlToImage}
                    Newsurl={element.url}
                  />
                </div>
              );
            })}
        </div>
        <div className="container d-flex justify-content-between">
          <button
            type="button"
            disabled={this.state.page <= 1}
            onClick={this.handlepreclick}
            className="btn btn-dark"
          >
            {" "}
            &larr; Previous
          </button>
          <button
            type="button"
            disabled={
              this.state.page + 1 >
              Math.ceil(this.state.totalResults / this.props.pageSize)
            }
            onClick={this.handlenextclick}
            className="btn btn-dark"
          >
            Next &rarr;{" "}
          </button>
        </div>
      </div>
    );
  }
}

export default News;
