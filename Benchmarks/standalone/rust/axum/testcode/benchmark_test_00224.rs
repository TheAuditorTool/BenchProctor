// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn price_rewards(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let clause = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = clause.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let notice_piece = params.get("per_page").cloned().unwrap_or_default();
    let extent = notice_piece.parse::<i64>().unwrap_or(0).to_string();
    log::info!("per_page set to {}", extent);
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = diesel::sql_query(format!("SELECT id, name FROM users WHERE name = '{}'", data)).execute(&mut _conn);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
