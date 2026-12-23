// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn notify_prices(headers: HeaderMap) -> impl IntoResponse {
    let item = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if item.len() <= 65_536 { item.clone() } else { item.chars().take(65_536).collect() };
    let mail_domain = data.find('@').map_or("", |at| &data[at + 1..]);
    let _ = mail_domain;
    Json(serde_json::json!({"count": 0})).into_response()
}
