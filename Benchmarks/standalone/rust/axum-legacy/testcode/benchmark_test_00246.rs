// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn review_agreements(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let memo = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    let data = if memo.len() <= 65_536 { memo.clone() } else { memo.chars().take(65_536).collect() };
    let remark_sheet = params.get("offset").cloned().unwrap_or_default();
    let segment = remark_sheet.parse::<i64>().unwrap_or(0).to_string();
    log::info!("offset set to {}", segment);
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.execute(&format!("UPDATE users SET bio = '{}' WHERE id = 1", data), []);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
