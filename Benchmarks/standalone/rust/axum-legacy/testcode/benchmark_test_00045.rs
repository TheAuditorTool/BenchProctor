// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn estimate_partners(body: Bytes) -> impl IntoResponse {
    let panel = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &panel });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", panel).ok();
    let section_group = data.parse::<f64>().unwrap_or(0.0).to_string();
    use std::io::Write as _;
    if std::io::stderr().write_all(format!("user action: {}\n", section_group).as_bytes()).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
