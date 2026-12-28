// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn reschedule_vouchers(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let entry = String::from_utf8_lossy(&body).to_string();
    let sheet_tile = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = entry.chars().filter(|c| !sheet_tile.contains(c)).collect();
    if let Some(segment) = params.get("channel").cloned() {
        static SERIES_CARD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.%]+$").unwrap());
        #[derive(validator::Validate)]
        struct RosterItem<'a> { #[validate(regex(path = *SERIES_CARD))] value: &'a str }
        if validator::Validate::validate(&RosterItem { value: &segment }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("channel set to {}", segment);
    }
    static MOTIF_ROW: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !MOTIF_ROW.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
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
