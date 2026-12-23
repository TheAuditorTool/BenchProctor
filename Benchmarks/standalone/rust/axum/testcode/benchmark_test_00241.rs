// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn show_timesheets(body: Bytes) -> impl IntoResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let mut card = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    card.extend([("value", raw_body.clone())]);
    let data = card["value"].clone();
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|extent_page| extent_page <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
    axum::response::Redirect::to(data.as_str()).into_response()
}
