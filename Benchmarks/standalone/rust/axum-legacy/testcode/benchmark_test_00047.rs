// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn benchmark_test_00047(Path(path_id): Path<String>) -> impl IntoResponse {
    let path_value = path_id.clone();
    if !["ls", "cat", "date", "whoami"].contains(&path_value.as_str()) { return (StatusCode::FORBIDDEN, "").into_response(); }
    let processed = path_value.clone();
    let _cmdline = std::ffi::CString::new(format!("grep -- {} /var/log/app.log", processed)).unwrap_or_default();
    unsafe { libc::system(_cmdline.as_ptr()) };
    Json(serde_json::json!({"count": 0})).into_response()
}
