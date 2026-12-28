// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn pin_segments(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let record = params.get("archived").cloned().unwrap_or_default();
    let column_block = matches!(record.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("archived={}", column_block));
    let segment = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:pin_segments'");
    let data = match segment.chars().next() { Some(_) => segment.clone(), None => "default".to_string() };
    let Ok(mut audit_log) = std::fs::OpenOptions::new().create(true).append(true).open("/var/log/app/audit.log") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    use std::io::Write as _;
    if writeln!(audit_log, "user action: {}", data).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_pin_segments(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let sheet = form.get("draft").cloned().unwrap_or_default();
    let Ok(excerpt) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if excerpt.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:pin_segments", sheet]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
