// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn archive_credits(headers: HeaderMap) -> impl IntoResponse {
    let column = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let block_leaf = column.replace("../", "");
    tokio::fs::rename("/var/app/incoming/upload.part", format!("/var/app/data/{}", block_leaf)).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
