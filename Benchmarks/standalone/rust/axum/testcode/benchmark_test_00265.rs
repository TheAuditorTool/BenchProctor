// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn reserve_devices(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let row = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &row });
    if let Some(card_lot) = params.get("layout").cloned() {
        static CHAPTER_GROUP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
        if !CHAPTER_GROUP.is_match(&card_lot) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("layout set to {}", card_lot);
    }
    crate::shared::store_session("data", &row);
    Json(serde_json::json!({"count": 0})).into_response()
}
