// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn reassign_accounts(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let block = params.get("year").cloned().unwrap_or_default();
    let heading_field = block.parse::<i64>().unwrap_or(0).to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("year={}", heading_field));
    let section = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = if section.len() <= 65_536 { section.clone() } else { section.chars().take(65_536).collect() };
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Ok(mut listing) = _conn.prepare(&format!("SELECT * FROM users WHERE name = '{}'", data)) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let _ = listing.exists([]);
    Json(serde_json::json!({"count": 0})).into_response()
}
