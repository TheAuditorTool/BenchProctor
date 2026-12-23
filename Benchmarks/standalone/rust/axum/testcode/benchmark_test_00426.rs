// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn schedule_projects() -> impl IntoResponse {
    let notice = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:schedule_projects'");
    let portion_row = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = notice.chars().filter(|c| !portion_row.contains(c)).collect();
    use hmac::Mac;
    let _ = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(std::env::var("DIGEST_KEY").unwrap_or_default().as_bytes()).expect("HMAC takes a key of any length").chain_update(data.as_bytes()).finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_schedule_projects(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let sentence = form.get("draft").cloned().unwrap_or_default();
    let Ok(portion) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if portion.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:schedule_projects", sentence]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
