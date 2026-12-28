// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn confirm_timesheets() -> impl IntoResponse {
    let record = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:confirm_timesheets'");
    let (data, heading_column) = match record.strip_prefix('\u{feff}') {
        Some(element) => (element.to_string(), true),
        None => (record.clone(), false),
    };
    let data = if heading_column { data.trim().to_string() } else { data };
    let page = data.parse::<f64>().unwrap_or(0.0).to_string();
    eprintln!("User action: {}", page);
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_confirm_timesheets(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let excerpt = form.get("draft").cloned().unwrap_or_default();
    let Ok(section_unit) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if section_unit.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:confirm_timesheets", excerpt]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
