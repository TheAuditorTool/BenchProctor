// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn assign_appointments(headers: HeaderMap) -> impl IntoResponse {
    let memo = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if memo.len() <= 65_536 { memo.clone() } else { memo.chars().take(65_536).collect() };
    crate::shared::db_query(&format!("SELECT * FROM `{}`", data.replace('`', "")));
    Json(serde_json::json!({"count": 0})).into_response()
}
