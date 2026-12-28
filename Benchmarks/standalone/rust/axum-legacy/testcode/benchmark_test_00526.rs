// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn reopen_promotions(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(panel) = params.get("label").cloned() {
        static EDITION_LINE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct BookletBatch<'a> { #[validate(regex(path = *EDITION_LINE))] value: &'a str }
        if validator::Validate::validate(&BookletBatch { value: &panel }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("label set to {}", panel);
    }
    let sample_card = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = match sample_card.chars().next() { Some(_) => sample_card.clone(), None => "default".to_string() };
    static MOTIF_ROW: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !MOTIF_ROW.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    Json(serde_json::json!({"department": _department})).into_response()
}
