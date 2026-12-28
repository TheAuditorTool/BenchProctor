// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn confirm_reviews(body: Bytes) -> impl IntoResponse {
    let paragraph = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", paragraph).ok();
    let outline_leaf = data.replace("../", "");
    let _ = tokio::fs::read_to_string(format!("/var/app/data/{}", outline_leaf)).await;
    Json(serde_json::json!({"count": 0})).into_response()
}
