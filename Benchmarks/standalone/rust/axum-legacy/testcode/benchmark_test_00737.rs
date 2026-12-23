// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn reopen_venues(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let posting = params.get("zoom").cloned().unwrap_or_default();
    let quote_panel = posting.parse::<f64>().unwrap_or(0.0).to_string();
    log::info!("zoom set to {}", quote_panel);
    let block = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &block });
    let mut data = block.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    static ALMANAC_STACK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%\\-]+$").unwrap());
    if !ALMANAC_STACK.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    use std::io::Write as _;
    if std::io::stderr().write_all(format!("user action: {}\n", data).as_bytes()).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
