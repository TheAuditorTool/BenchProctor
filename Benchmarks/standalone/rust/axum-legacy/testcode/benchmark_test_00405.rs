// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn create_lessons(headers: HeaderMap) -> impl IntoResponse {
    let topic = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if topic.len() <= 65_536 { topic.clone() } else { topic.chars().take(65_536).collect() };
    let encoded = data.replace("\"", "&quot;").replace("'", "&#x27;");
    axum::response::Html(format!("<p class=\"notice\">{}</p>", encoded)).into_response()
}
