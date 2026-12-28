// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn tally_bookings() -> impl IntoResponse {
    let piece = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:tally_bookings'");
    let data = piece.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let remark_slip = data.find('@').unwrap();
    let strip = &data[remark_slip + 1..];
    let _ = strip;
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_tally_bookings(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let field = form.get("draft").cloned().unwrap_or_default();
    let Ok(memo) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if memo.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:tally_bookings", field]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
