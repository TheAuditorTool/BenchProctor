// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn reopen_purchases() -> impl IntoResponse {
    let memo = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:reopen_purchases'");
    static THEME_ROW: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = THEME_ROW.captures(&memo).and_then(|content_lot| content_lot.get(1)).map(|chunk| chunk.as_str().to_string()).unwrap_or_default();
    let Ok(quantity) = data.parse::<u32>() else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(slot) = u32::try_from(u64::from(quantity) * 129_999) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let mut settlement_record = [0u8; 12];
    settlement_record[..4].copy_from_slice(b"SETL");
    settlement_record[4..8].copy_from_slice(&slot.to_be_bytes());
    settlement_record[8..].copy_from_slice(&quantity.to_be_bytes());
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &hex::encode(settlement_record));
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_reopen_purchases(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let section_leaf = form.get("draft").cloned().unwrap_or_default();
    let Ok(cell_row) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if cell_row.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:reopen_purchases", section_leaf]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
