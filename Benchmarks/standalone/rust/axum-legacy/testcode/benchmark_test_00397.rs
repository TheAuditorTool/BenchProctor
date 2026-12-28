// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn notify_reviews(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(topic) = params.get("view").cloned() {
        static EDITION_LEAF: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
        if !EDITION_LEAF.is_match(&topic) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("view set to {}", topic);
    }
    let item_row = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = item_row.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    static EDITION_STRIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct RegisterLot<'a> { #[validate(regex(path = *EDITION_STRIP))] value: &'a str }
    if validator::Validate::validate(&RegisterLot { value: &data }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    crate::shared::store_session("data", &data);
    Json(serde_json::json!({"count": 0})).into_response()
}
