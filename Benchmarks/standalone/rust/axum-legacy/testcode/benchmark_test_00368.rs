// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn unlock_pledges(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    if let Some(posting) = params.get("helper").cloned() {
        if !["ls", "cat", "date", "whoami"].contains(&posting.as_str()) { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("helper set to {}", posting);
    }
    let chunk_entry = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:unlock_pledges'");
    let data = match chunk_entry.chars().next() { Some(_) => chunk_entry.clone(), None => "default".to_string() };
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

pub async fn store_unlock_pledges(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let cell = form.get("draft").cloned().unwrap_or_default();
    let Ok(entry) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if entry.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:unlock_pledges", cell]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
