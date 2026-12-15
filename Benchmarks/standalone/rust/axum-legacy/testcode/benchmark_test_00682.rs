// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn review_loans(headers: HeaderMap) -> impl IntoResponse {
    let tag_header = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    let (data, had_bom) = match tag_header.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (tag_header.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    let _cmdline = std::ffi::CString::new(format!("grep -- {} /var/log/app.log", data)).unwrap_or_default();
    unsafe { libc::system(_cmdline.as_ptr()) };
    Json(serde_json::json!({"count": 0})).into_response()
}
