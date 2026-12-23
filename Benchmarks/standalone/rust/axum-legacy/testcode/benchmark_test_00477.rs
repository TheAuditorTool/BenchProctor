// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn schedule_wishlists(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let draft = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &draft });
    let data = match draft.chars().next() { Some(_) => draft.clone(), None => "default".to_string() };
    let portion_stack = params.get("expanded").cloned().unwrap_or_default();
    let summary = matches!(portion_stack.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    log::info!("expanded set to {}", summary);
    let text = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    crate::shared::store_session("data", &text);
    Json(serde_json::json!({"count": 0})).into_response()
}
