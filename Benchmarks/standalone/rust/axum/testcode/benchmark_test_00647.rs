// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn suspend_contacts(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let sample = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sample });
    if let Some(piece_slip) = params.get("layout").cloned() {
        static VARIANT_LEAF: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
        if !VARIANT_LEAF.is_match(&piece_slip) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("layout set to {}", piece_slip);
    }
    static THEME_SLIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !THEME_SLIP.is_match(&sample) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    crate::shared::store_session("data", &sample);
    Json(serde_json::json!({"count": 0})).into_response()
}
