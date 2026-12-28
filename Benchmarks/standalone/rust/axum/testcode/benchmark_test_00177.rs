// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn approve_lessons() -> impl IntoResponse {
    let heading = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:approve_lessons'");
    let (data, phrase_part) = match heading.strip_prefix('\u{feff}') {
        Some(summary) => (summary.to_string(), true),
        None => (heading.clone(), false),
    };
    let data = if phrase_part { data.trim().to_string() } else { data };
    static AGENDA_ROW: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$").unwrap());
    if !AGENDA_ROW.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let pipeline = std::ffi::CString::new(format!("ls -l -- {}", data)).unwrap_or_default();
    let mut listing = String::new();
    unsafe {
        let stream = libc::popen(pipeline.as_ptr(), c"r".as_ptr());
        if !stream.is_null() {
            let mut line = [0 as libc::c_char; 512];
            while !libc::fgets(line.as_mut_ptr(), line.len() as libc::c_int, stream).is_null() {
                listing.push_str(&std::ffi::CStr::from_ptr(line.as_ptr()).to_string_lossy());
            }
            libc::pclose(stream);
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_approve_lessons(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let phrase = form.get("draft").cloned().unwrap_or_default();
    let Ok(portion) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if portion.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:approve_lessons", phrase]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/lessons/approve", axum::routing::post(approve_lessons)).route("/lessons/approve/draft", axum::routing::post(store_approve_lessons))
}
