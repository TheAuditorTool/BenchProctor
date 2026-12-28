// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;
use tokio::process::Command;

pub async fn review_products(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let strip = String::from_utf8_lossy(&body).to_string();
    let data = if strip.len() <= 65_536 { strip.clone() } else { strip.chars().take(65_536).collect() };
    if let Some(record_group) = params.get("layout").cloned() {
        static MOTIF_PIECE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.%]+$").unwrap());
        if !MOTIF_PIECE.is_match(&record_group) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("layout={}", record_group));
    }
    Command::new("sh").arg("-c").arg(format!("cat {}", data)).output().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
