// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn merge_vouchers() -> impl IntoResponse {
    let block = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:merge_vouchers'");
    let data = block.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Ok(mut item_piece) = _conn.prepare(&format!("SELECT * FROM users WHERE name = '{}'", data)) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let _ = item_piece.exists([]);
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_merge_vouchers(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let column = form.get("draft").cloned().unwrap_or_default();
    let Ok(note) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if note.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:merge_vouchers", column]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
