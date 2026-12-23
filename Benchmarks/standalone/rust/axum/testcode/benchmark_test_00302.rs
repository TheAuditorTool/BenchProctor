// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn publish_visits(body: Bytes) -> impl IntoResponse {
    let fragment = String::from_utf8_lossy(&body).to_string();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", fragment).ok();
    let quote_sheet = data.replace("../", "");
    tokio::fs::copy(format!("/var/app/data/{}", quote_sheet), "/var/app/exports/report.copy").await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
