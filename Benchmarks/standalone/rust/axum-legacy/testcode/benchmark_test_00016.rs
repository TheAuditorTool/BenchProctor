// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn submit_badges() -> impl IntoResponse {
    let snapshot = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:submit_badges'");
    struct Submission { value: String }
    let Submission { value: data } = Submission { value: snapshot.clone() };
    static MOTIF_COLUMN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%\\-]+$").unwrap());
    if !MOTIF_COLUMN.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    eprintln!("User action: {}", data);
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_submit_badges(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let note_slip = form.get("draft").cloned().unwrap_or_default();
    let Ok(heading_part) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if heading_part.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:submit_badges", note_slip]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
