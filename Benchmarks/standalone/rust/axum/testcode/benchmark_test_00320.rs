// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn extend_promotions() -> impl IntoResponse {
    let piece = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:extend_promotions'");
    let data = piece.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let Some(cell_entry) = data.find('@') else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let field = &data[cell_entry + 1..];
    let _ = field;
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_extend_promotions(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let page = form.get("draft").cloned().unwrap_or_default();
    let Ok(text) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if text.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:extend_promotions", page]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
