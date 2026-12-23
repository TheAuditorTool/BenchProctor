// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reassign_portfolios(headers: HeaderMap) -> impl IntoResponse {
    let clause = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &clause });
    let data: String = clause.chars().take(1_048_576).collect();
    let strip_batch = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    crate::shared::store_session("data", &strip_batch);
    Json(serde_json::json!({"count": 0})).into_response()
}
