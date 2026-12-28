// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn assign_rewards(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let field = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|listing_line| listing_line.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &field });
    let data: String = field.chars().take(1_048_576).collect();
    if let Some(subject) = params.get("sort").cloned() {
        static SCHEME_RECORD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !SCHEME_RECORD.is_match(&subject) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("sort set to {}", subject);
    }
    static SCHEME_LINE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%~\\-]+$").unwrap());
    if !SCHEME_LINE.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", data));
    Json(serde_json::json!({"department": _department})).into_response()
}
