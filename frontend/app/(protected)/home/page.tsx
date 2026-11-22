function Home() {
  return (
    <div className="home-page">

      <div className="home-header">
        <h1>ホーム</h1>
        <p>NEWS Analysis System</p>
      </div>

      <div className="feature-grid">

        <div className="feature-card">
          <h3>コードニュース検索</h3>
          <p>言語およびフレームワーク関連のニュースを検索します。</p>
        </div>

        <div className="feature-card">
          <h3>インフラニュース検索</h3>
          <p>クラウドおよびオンプレミス関連のニュースを検索します。</p>
        </div>

        <div className="feature-card">
          <h3>AIニュース検索</h3>
          <p>AI関連のニュースを検索します。</p>
        </div>
        
        <div className="feature-card">
          <h3>障害ニュース検索</h3>
          <p>障害関連のニュースを検索します。</p>
        </div>

        <div className="feature-card">
          <h3>保存済ニュース表示</h3>
          <p>上記で保存したニュースを一覧表示します。</p>
        </div>

        <div className="feature-card">
          <h3>アンケート</h3>
          <p>意見・改善案を投稿できます。</p>
        </div>

      </div>

    </div>
  )
}

export default Home