"use client"

import { useState,FormEvent } from 'react'
import { useAuth } from '../../../context/AuthContext'

function Survey() {

  const { userInfo } = useAuth()

  const [comment, setComment] = useState("")

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {

    if(comment.trim() === ""){
      alert("コメントを入力してください。");
      return;
    } else if (comment.length() > 500){
      alert("500文字以内でお願いします。現在、" + comment.length + "文字です。");
      return;
    } else if (!confirm("アンケートを送信しますか？")) {
      return;
    }

  const response = await fetch("/api/request/survey", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      userId: userInfo?.userId,
      comment
    }),
  });

  if (!response.ok) {
    alert("アンケートの送信に失敗しました。");
  } else {
    setComment("");
  }

  }


  return (

    <div className="survey-page">

      <div className="survey-header">
        <h1>アンケート</h1>
        <p>システムへのご意見・ご要望をお聞かせください。</p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="survey-card"
      >

        <div className="survey-title">

          <h2>ご意見・ご要望</h2>

          <span>
            お気軽にお書きください
          </span>

        </div>

        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="例：検索機能をもっと使いやすくしてほしい"
          className="survey-textarea"
          required
        />

        <button
          type="submit"
          className="primary-button"
          disabled={isLoading}
        >
          送信
        </button>

      </form>

    </div>

  )
}

export default Survey