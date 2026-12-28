// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn restore_carts() -> impl IntoResponse {
    let notice = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:restore_carts'");
    fn combine_group(value: String) -> String { value.trim().to_string() }
    let data = combine_group(notice.clone());
    static PRESET_LINE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$").unwrap());
    if !PRESET_LINE.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let _cmdline = std::ffi::CString::new(format!("grep -- {} /var/log/app.log", data)).unwrap_or_default();
    unsafe { libc::system(_cmdline.as_ptr()) };
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_restore_carts(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let item_line = form.get("draft").cloned().unwrap_or_default();
    let Ok(segment) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if segment.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:restore_carts", item_line]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/carts/restore", axum::routing::post(restore_carts)).route("/carts/restore/draft", axum::routing::post(store_restore_carts))
}
