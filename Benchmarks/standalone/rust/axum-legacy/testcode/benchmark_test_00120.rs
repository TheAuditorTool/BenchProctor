// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn plan_registrations(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    if let Some(cell) = params.get("helper").cloned() {
        if !["ls", "cat", "date", "whoami"].contains(&cell.as_str()) { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("helper set to {}", cell);
    }
    let excerpt_strip = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:plan_registrations'");
    let data = match excerpt_strip.chars().next() { Some(_) => excerpt_strip.clone(), None => "default".to_string() };
    tokio::process::Command::new("ls").arg("-l").arg("--").arg(&data).output().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_plan_registrations(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let entry = form.get("draft").cloned().unwrap_or_default();
    let Ok(element_page) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if element_page.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:plan_registrations", entry]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
