// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn restore_vendors(headers: HeaderMap) -> impl IntoResponse {
    let block = headers.get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &block });
    let card_piece = std::collections::HashMap::from([("value", block.clone())]);
    let data = card_piece.get("value").cloned().unwrap_or_default();
    let extent_block = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    let _department = crate::shared::xpath_eval(&format!("//user[@id='{}']/department", extent_block));
    Json(serde_json::json!({"department": _department})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/vendors/restore", axum::routing::post(restore_vendors))
}
