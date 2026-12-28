// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn track_lots() -> impl IntoResponse {
    let heading = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:track_lots'");
    fn convert_row(content_slip: String) -> String { content_slip.trim().to_string() }
    let data = convert_row(heading.clone());
    static PRIMER_PANEL: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$").unwrap());
    if !PRIMER_PANEL.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let _cmdline = std::ffi::CString::new(format!("grep -- {} /var/log/app.log", data)).unwrap_or_default();
    unsafe { libc::system(_cmdline.as_ptr()) };
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_track_lots(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let portion = form.get("draft").cloned().unwrap_or_default();
    let Ok(title) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if title.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:track_lots", portion]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/lots/track", axum::routing::post(track_lots)).route("/lots/track/draft", axum::routing::post(store_track_lots))
}
