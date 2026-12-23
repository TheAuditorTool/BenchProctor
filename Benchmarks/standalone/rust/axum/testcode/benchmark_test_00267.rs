// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn split_units() -> impl IntoResponse {
    let summary = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:split_units'");
    let content_column = summary.trim();
    let data = match content_column.len() {
        0 => String::new(),
        n if n > 65_536 => content_column.chars().take(65_536).collect(),
        _ => content_column.to_string(),
    };
    let contact_row = [data.as_str(), "active"].join(",");
    let Ok(mut contacts_export) = std::fs::OpenOptions::new().create(true).append(true).open("/var/lib/app/exports/contacts.csv") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    use std::io::Write as _;
    if writeln!(contacts_export, "{}", contact_row).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_split_units(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let element = form.get("draft").cloned().unwrap_or_default();
    let Ok(sentence) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if sentence.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:split_units", element]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/units/split", axum::routing::post(split_units)).route("/units/split/draft", axum::routing::post(store_split_units))
}
