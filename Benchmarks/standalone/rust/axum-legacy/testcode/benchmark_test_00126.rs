// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reassign_payments(headers: HeaderMap) -> impl IntoResponse {
    let clause = headers.get("cookie").and_then(|v| v.to_str().ok()).and_then(|s| s.split(';').find(|c| c.trim_start().starts_with("session_token="))).map(|c| c.trim_start().trim_start_matches("session_token=").to_string()).unwrap_or_default();
    let data = urlencoding::decode(&clause).unwrap_or_default().to_string();
    let mail_domain = data.find('@').map_or("", |at| &data[at + 1..]);
    let _ = mail_domain;
    Json(serde_json::json!({"count": 0})).into_response()
}
