// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;

pub async fn submit_customers(headers: HeaderMap) -> impl IntoResponse {
    let topic = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(topic.len());
    for ch in topic.chars() {
        if ch != '\0' { data.push(ch); }
    }
    axum::response::Html(format!("<p class=\"notice\">{}</p>", data)).into_response()
}
