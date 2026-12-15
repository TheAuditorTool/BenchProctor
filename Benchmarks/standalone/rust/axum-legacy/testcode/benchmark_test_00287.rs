// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn confirm_purchases(Path(path_id): Path<String>) -> impl IntoResponse {
    let path_value = path_id.clone();
    let (data, had_bom) = match path_value.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (path_value.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    let processed = shell_escape::escape(std::borrow::Cow::from(&data)).to_string();
    let _cmdline = std::ffi::CString::new(format!("grep -- {} /var/log/app.log", processed)).unwrap_or_default();
    unsafe { libc::system(_cmdline.as_ptr()) };
    Json(serde_json::json!({"count": 0})).into_response()
}
