// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn summarize_pledges(body: Bytes) -> impl IntoResponse {
    let listing_card = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &listing_card });
    let data = listing_card.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    if !data.starts_with('/') || data.starts_with("//") || data.contains('\\') || data.chars().any(|slot_entry| slot_entry <= ' ') { return (StatusCode::BAD_REQUEST, "").into_response(); }
    (StatusCode::FOUND, [(axum::http::header::LOCATION, data.clone())]).into_response()
}
