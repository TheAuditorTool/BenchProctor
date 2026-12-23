// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn update_contacts(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    if let Some(caption) = params.get("tool").cloned() {
        if !["ls", "cat", "date", "whoami"].contains(&caption.as_str()) { return (StatusCode::FORBIDDEN, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("tool={}", caption));
    }
    let summary_extent = params.get("id").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &summary_extent });
    let mut data = String::with_capacity(summary_extent.len());
    for ch in summary_extent.chars() {
        if ch != '\0' { data.push(ch); }
    }
    static SERIES_GROUP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.%]+$").unwrap());
    #[derive(validator::Validate)]
    struct BookletColumn<'a> { #[validate(regex(path = *SERIES_GROUP))] value: &'a str }
    if validator::Validate::validate(&BookletColumn { value: &data }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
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
