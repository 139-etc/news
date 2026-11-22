/* ユーザーマスタ */
CREATE TABLE IF NOT EXISTS user_account (
    user_id VARCHAR(16) PRIMARY KEY
  , password VARCHAR(60)
  , role VARCHAR(10)
);

/* コード定義(カテゴリ) */
CREATE TABLE IF NOT EXISTS code_category (
    id VARCHAR(2) PRIMARY KEY
  , content VARCHAR(10)
);

/* コード定義(期間) */
CREATE TABLE IF NOT EXISTS code_period (
    id VARCHAR(2) PRIMARY KEY
  , content VARCHAR(10)
);

/* コード定義(検索条件) */
CREATE TABLE IF NOT EXISTS search_parameter (
    id VARCHAR(4) PRIMARY KEY
  , big_cat VARCHAR(10)
  , mid_cat VARCHAR(10)
  , sub_cat VARCHAR(50)
);

/* 記事マスタ */
CREATE TABLE IF NOT EXISTS article (
    article_id BIGINT PRIMARY KEY
  , url VARCHAR(100)
  , title VARCHAR(100)
  , inserted_at TIMESTAMP
  , seendate TIMESTAMP
);

/* ブックマークマスタ */
CREATE TABLE IF NOT EXISTS bookmark (
    user_id VARCHAR(16) NOT NULL
  , article_id BIGINT NOT NULL
  , PRIMARY KEY (user_id, article_id)
  , FOREIGN KEY (user_id) REFERENCES user_account(user_id)
  , FOREIGN KEY (article_id) REFERENCES article(article_id)
);
  
/* 感想マスタ */
CREATE TABLE IF NOT EXISTS survey (
    survey_id BIGINT PRIMARY KEY
  , user_id VARCHAR(16)
  , comment VARCHAR(500)
  , inserted_at TIMESTAMP
  , FOREIGN KEY (user_id) REFERENCES user_account(user_id)
);
