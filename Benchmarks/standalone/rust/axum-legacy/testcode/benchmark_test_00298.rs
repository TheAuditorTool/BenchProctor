// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;
use tokio::process::Command;

pub async fn review_coupons(headers: HeaderMap) -> impl IntoResponse {
    let entry = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = entry.replace("\t", " ");
    Command::new("echo").arg(&data).output().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
