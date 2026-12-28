// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn track_articles(headers: HeaderMap) -> impl IntoResponse {
    let topic = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if topic.len() <= 65_536 { topic.clone() } else { topic.chars().take(65_536).collect() };
    axum::response::Html(format!("<p class=\"notice\">{}</p>", data)).into_response()
}
