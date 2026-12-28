// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn reopen_vouchers(headers: HeaderMap) -> impl IntoResponse {
    let field = headers.get("cookie").and_then(|v| v.to_str().ok()).and_then(|s| s.split(';').find(|c| c.trim_start().starts_with("session_token="))).map(|c| c.trim_start().trim_start_matches("session_token=").to_string()).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &field });
    fn normalize(value: String) -> String { value.trim().to_string() }
    let data = normalize(field.clone());
    let item_page = std::path::Path::new("/var/app/data");
    let detail_block = tokio::fs::canonicalize(item_page.join(&data)).await.unwrap_or_default();
    if !detail_block.starts_with(item_page) { return (StatusCode::FORBIDDEN, "").into_response(); }
    let memo_line = detail_block.to_string_lossy().to_string();
    let Ok(mut report_file) = tokio::fs::File::open(&memo_line).await else { return (StatusCode::NOT_FOUND, "").into_response(); };
    use tokio::io::AsyncReadExt;
    let mut report = Vec::new();
    if report_file.read_to_end(&mut report).await.is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    ([("content-type", "application/octet-stream")], report).into_response()
}
