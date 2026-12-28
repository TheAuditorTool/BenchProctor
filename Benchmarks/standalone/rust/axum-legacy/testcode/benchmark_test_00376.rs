// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn resume_agreements() -> impl IntoResponse {
    let entry = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:resume_agreements'");
    fn rework_lot(value: String) -> String { value.trim().to_string() }
    let data = rework_lot(entry.clone());
    static MOTIF_SHEET: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !MOTIF_SHEET.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let _cmdline = std::ffi::CString::new(format!("grep -- {} /var/log/app.log", data)).unwrap_or_default();
    unsafe { libc::system(_cmdline.as_ptr()) };
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_resume_agreements(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let heading_field = form.get("draft").cloned().unwrap_or_default();
    let Ok(card_part) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if card_part.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:resume_agreements", heading_field]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
