// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn approve_inspections(headers: HeaderMap) -> impl IntoResponse {
    let page = headers.get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &page });
    let data = format!("{:.65535}", page);
    let content_record: Option<String> = std::env::var(data.as_str()).ok();
    let Some(value) = content_record else { return (StatusCode::NOT_FOUND, "").into_response(); };
    let _ = value;
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/inspections/approve", axum::routing::post(approve_inspections))
}
