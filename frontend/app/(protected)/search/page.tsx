"use client"

import { useState, useEffect } from "react"

function NewsSearch() {

  type SearchParameter = {
    bigCat: string;
    midCat: string;
    subCat: string;
  }

  type SearchResponse = {
    searchParameters: SearchParameter[];
  }

  const [searchParameters, setSearchParameters] = useState<SearchParameter[]>([])
  const [bigCat, setBigCat] = useState('すべて');
  const [midCat, setMidCat] = useState('すべて');
  const [subCat, setSubCat] = useState('すべて');

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const fetchSearchParameters = async () => {
      const response = await fetch("/api/response/search");
      const data: SearchResponse = await response.json();

      setSearchParameters(data.searchParameters);
    };

    fetchSearchParameters();
  },[]);

  const bigCatList = [
    ...new Set(searchParameters.map(item => item.bigCat))
  ]
  
  const midCatList = [
    ...new Set(
    searchParameters.filter(item => bigCat === "すべて" || item.bigCat === bigCat )
    .map(item => item.midCat))
  ]

  const subCatList = [
    ...new Set(
    searchParameters.filter(item =>
      ( bigCat === "すべて" || item.bigCat === bigCat ) &&
      ( midCat === "すべて" || item.midCat === midCat) )
    .map(item => item.subCat))
  ]


  const submitNewsSearch = (
    e: React.FormEvent<HTMLFormElement>
  ) => {

    e.preventDefault()

    const formData = new FormData(e.currentTarget)

    console.log(formData)

    setVisible(true);
  }

  return (

    <div className="search-page">

      <div className="search-header">
        <h1>ニュース検索</h1>
        <p>分類を指定してニュースを検索します。</p>
      </div>

      <form
        onSubmit={submitNewsSearch}
        className="search-layout"
      >

        <div className="search-card">

          <h2>検索条件</h2>

          <div className="search-form">

            <div className="form-group">
              {/* 大分類 */}
              <h3>大分類</h3>
              <select value={bigCat}
                onChange={(e) => {
                setBigCat(e.target.value);
                setMidCat("すべて");
                setSubCat("すべて");
                }}
              >

              <option value="すべて">すべて</option>
              {bigCatList.map(item => (
                <option key={item} value={item}>{item}</option>
                ))}

              </select>

              {/* 中分類 */}
              <h3>中分類</h3>
              <select
              value={midCat}
              onChange={(e) => {
              setMidCat(e.target.value);
              setSubCat("すべて");
              }}
              >

              <option value="すべて">すべて</option>
              {midCatList.map(item => (
              <option key={item} value={item}>{item}</option>
              ))}

              </select>

              {/* 小分類 */}
              <h3>小分類</h3>
              <select
              value={subCat}
              onChange={(e) => setSubCat(e.target.value)}
              >

              <option value="すべて">すべて</option>
              {subCatList.map(item => (
              <option key={item} value={item}>{item}</option>
              ))}

            </select>
            </div>

          </div>

          <button
            type="submit"
            name="search"
            className="primary-button"
          >
            検索開始
          </button>

        </div>

        <div className="search-form" 
          style={{ visibility: visible ? "visible" : "hidden" }}>

          {/* 検索結果 */}

          <div className="search-card">

            <div className="card-header">

              <h2>検索結果</h2>

            </div>


            <h3>タイトル</h3>
            <textarea
              rows={2}
              readOnly
              name="summary"
              className="summary-area-title"
            />

            <h3>本文</h3>
            <textarea
              rows={20}
              readOnly
              name="summary"
              className="summary-area-text"
            />

          </div>

        </div>

      </form>

    </div>

  )

}

export default NewsSearch