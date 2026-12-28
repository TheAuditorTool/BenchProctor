// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;
use tokio::process::Command;

pub async fn archive_refunds(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let segment = String::from_utf8_lossy(&body).to_string();
    let data = if segment.len() <= 65_536 { segment.clone() } else { segment.chars().take(65_536).collect() };
    if let Some(item_piece) = params.get("layout").cloned() {
        static MOTIF_LINE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.%]+$").unwrap());
        if !MOTIF_LINE.is_match(&item_piece) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("layout={}", item_piece));
    }
    static EDITION_SLIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.%]+$").unwrap());
    if !EDITION_SLIP.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    Command::new("sh").arg("-c").arg(format!("cat {}", data)).output().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
