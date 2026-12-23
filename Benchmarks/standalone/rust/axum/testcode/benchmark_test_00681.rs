// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn price_orders(body: Bytes) -> impl IntoResponse {
    let notice = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &notice });
    let data = serde_json::from_str::<serde_json::Value>(&notice)
        .ok().and_then(|v| v["value"].as_str().map(|s| s.to_string())).unwrap_or_default();
    use md5::Digest;
    let mut clause_card = md5::Md5::new();
    clause_card.update(data.as_bytes());
    let _ = clause_card.finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}
