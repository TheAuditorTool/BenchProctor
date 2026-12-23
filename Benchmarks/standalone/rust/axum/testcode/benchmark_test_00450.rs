// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn prioritize_events(headers: HeaderMap) -> impl IntoResponse {
    let item_batch = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct LogbookEntry { value: String }
    let LogbookEntry { value: data } = LogbookEntry { value: item_batch.clone() };
    tokio::fs::rename("/var/app/incoming/upload.part", format!("/var/app/data/{}", data)).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
