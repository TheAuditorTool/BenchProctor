// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn close_fleets(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(draft) = params.get("sku").cloned() {
        if let Ok(remark_part) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
            let _ = remark_part.query_row("SELECT id, name FROM products WHERE sku = :name", rusqlite::named_params! { ":name": draft }, |chunk| chunk.get::<_, String>(1));
        }
        log::info!("sku lookup finished");
    }
    let passage = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let mut data = String::with_capacity(passage.len());
    for ch in passage.chars() {
        if ch != '\0' { data.push(ch); }
    }
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.query_row("SELECT id, name FROM users WHERE name = :name", rusqlite::named_params! { ":name": data }, |row| row.get::<_, String>(1));
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
