package hackernews

import (
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"sync"
	"time"
)

const baseURL = "https://hacker-news.firebaseio.com/v0"

type SearchResponse struct {
	Hits []SearchArticle `json:"hits"`
}

type SearchArticle struct {
	Title       string `json:"title"`
	URL         string `json:"url"`
	Author      string `json:"author"`
	CreatedAt   string `json:"created_at"`
	Points      int    `json:"points"`
	NumComments int    `json:"num_comments"`
	ObjectID    string `json:"objectID"`
}

// キーワード検索
func (c *Client) SearchArticles(ctx context.Context, query string) ([]SearchArticle, error) {
	apiURL := "https://hn.algolia.com/api/v1/search"

	req, err := http.NewRequestWithContext(
		ctx,
		http.MethodGet,
		apiURL,
		nil,
	)
	if err != nil {
		return nil, err
	}

	params := req.URL.Query()
	params.Set("query", query)
	params.Set("tags", "story")
	params.Set("hitsPerPage", "30")
	req.URL.RawQuery = params.Encode()

	resp, err := c.httpClient.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("Hacker News Search API error: %d", resp.StatusCode)
	}

	var result SearchResponse

	if err := json.NewDecoder(resp.Body).Decode(&result); err != nil {
		return nil, err
	}

	return result.Hits, nil
}

type Article struct {
	ID          int    `json:"id"`
	Title       string `json:"title"`
	URL         string `json:"url"`
	By          string `json:"by"`
	Time        int64  `json:"time"`
	Score       int    `json:"score"`
	Descendants int    `json:"descendants"`
	Type        string `json:"type"`
	Deleted     bool   `json:"deleted"`
	Dead        bool   `json:"dead"`
}

type Client struct {
	httpClient *http.Client
}

func NewClient() *Client {
	return &Client{
		httpClient: &http.Client{
			Timeout: 30 * time.Second,
		},
	}
}

// 人気記事ID一覧を取得
func (c *Client) fetchTopStoryIDs(ctx context.Context) ([]int, error) {
	req, err := http.NewRequestWithContext(
		ctx,
		http.MethodGet,
		baseURL+"/topstories.json",
		nil,
	)
	if err != nil {
		return nil, err
	}

	resp, err := c.httpClient.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("Hacker News API error: %d", resp.StatusCode)
	}

	var ids []int

	if err := json.NewDecoder(resp.Body).Decode(&ids); err != nil {
		return nil, err
	}

	return ids, nil
}

// 個別記事を取得
func (c *Client) fetchArticle(ctx context.Context, id int) (Article, error) {
	var article Article

	url := fmt.Sprintf("%s/item/%d.json", baseURL, id)

	req, err := http.NewRequestWithContext(
		ctx,
		http.MethodGet,
		url,
		nil,
	)
	if err != nil {
		return article, err
	}

	resp, err := c.httpClient.Do(req)
	if err != nil {
		return article, err
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		return article, fmt.Errorf("item API error: %d", resp.StatusCode)
	}

	if err := json.NewDecoder(resp.Body).Decode(&article); err != nil {
		return article, err
	}

	return article, nil
}

// 人気記事を取得
func (c *Client) FetchTopStories(ctx context.Context, limit int) ([]Article, error) {
	ids, err := c.fetchTopStoryIDs(ctx)
	if err != nil {
		return nil, err
	}

	if limit <= 0 || limit > len(ids) {
		limit = len(ids)
	}

	ids = ids[:limit]

	articles := make([]Article, limit)

	type Job struct {
		Index int
		ID    int
	}

	jobs := make(chan Job)

	var wg sync.WaitGroup

	workerCount := 5
	if limit < workerCount {
		workerCount = limit
	}

	// 最大5件ずつ並列取得
	for i := 0; i < workerCount; i++ {
		wg.Add(1)

		go func() {
			defer wg.Done()

			for job := range jobs {
				article, err := c.fetchArticle(ctx, job.ID)
				if err != nil {
					continue
				}

				if article.Deleted || article.Dead || article.Type != "story" {
					continue
				}

				articles[job.Index] = article
			}
		}()
	}

	for i, id := range ids {
		jobs <- Job{
			Index: i,
			ID:    id,
		}
	}

	close(jobs)
	wg.Wait()

	// 空の記事を除外
	result := make([]Article, 0, len(articles))

	for _, article := range articles {
		if article.ID != 0 {
			result = append(result, article)
		}
	}

	return result, nil
}
