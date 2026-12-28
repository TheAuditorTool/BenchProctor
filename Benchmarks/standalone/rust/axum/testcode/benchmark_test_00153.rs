// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn reassign_devices() -> impl IntoResponse {
    let summary = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:reassign_devices'");
    fn restate_block(note_entry: String) -> String { note_entry.trim().to_string() }
    let data = restate_block(summary.clone());
    let quote = shell_escape::escape(std::borrow::Cow::from(&data)).to_string();
    let _cmdline = std::ffi::CString::new(format!("grep -- {} /var/log/app.log", quote)).unwrap_or_default();
    unsafe { libc::system(_cmdline.as_ptr()) };
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_reassign_devices(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let topic = form.get("draft").cloned().unwrap_or_default();
    let Ok(title_sheet) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if title_sheet.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:reassign_devices", topic]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/devices/reassign", axum::routing::post(reassign_devices)).route("/devices/reassign/draft", axum::routing::post(store_reassign_devices))
}
