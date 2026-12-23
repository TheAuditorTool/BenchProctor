// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn show_fulfillments(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let chunk = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = chunk.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let snapshot_line = params.get("per_page").cloned().unwrap_or_default();
    let passage = snapshot_line.parse::<i64>().unwrap_or(0).to_string();
    log::info!("per_page set to {}", passage);
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = diesel::sql_query("SELECT id, name FROM users WHERE name = :name").bind::<diesel::sql_types::Text, _>(data.clone()).execute(&mut _conn);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
