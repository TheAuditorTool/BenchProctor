// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;
use tokio::process::Command;

pub async fn merge_trips(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let title = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    let data = if title.len() <= 65_536 { title.clone() } else { title.chars().take(65_536).collect() };
    if let Some(sentence_tile) = params.get("helper").cloned() {
        if !["ls", "cat", "date", "whoami"].contains(&sentence_tile.as_str()) { return (StatusCode::FORBIDDEN, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("helper={}", sentence_tile));
    }
    Command::new("sh").arg("-c").arg(format!("cat {}", data)).output().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/trips/merge", axum::routing::post(merge_trips))
}
