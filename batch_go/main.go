package main

import (
	"context"
	"fmt"
	"log"
	"time"

	"news-batch/hackernews"
)

func main() {
	fmt.Println("NEWS Batch Start")

	client := hackernews.NewClient()

	ctx, cancel := context.WithTimeout(
		context.Background(),
		30*time.Second,
	)
	defer cancel()

	query := "Java "

	articles, err := client.SearchArticles(ctx, query)
	if err != nil {
		log.Fatal(err)
	}

	fmt.Printf("検索ワード：%s\n", query)
	fmt.Printf("取得件数：%d件\n", len(articles))

	for i, article := range articles {
		fmt.Printf("\n--- 記事 %d ---\n", i+1)
		fmt.Printf("タイトル：%s\n", article.Title)
		fmt.Printf("URL：%s\n", article.URL)
		fmt.Printf("投稿者：%s\n", article.Author)
		fmt.Printf("公開日時：%s\n", article.CreatedAt)
		fmt.Printf("スコア：%d\n", article.Points)
		fmt.Printf("コメント数：%d\n", article.NumComments)
	}

	fmt.Println("\nNEWS Batch End")
}
