// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn settle_fulfillments(headers: HeaderMap) -> impl IntoResponse {
    let record = headers.get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &record });
    let data = record.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    use rand::Rng;
    let mut subject_piece = rand::make_rng::<rand::rngs::StdRng>();
    let _token = subject_piece.next_u64();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/fulfillments/settle", axum::routing::post(settle_fulfillments))
}
