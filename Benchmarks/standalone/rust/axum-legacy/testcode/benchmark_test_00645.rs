// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn plan_reviews(body: Bytes) -> impl IntoResponse {
    let sample = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sample });
    let mut data = sample.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    crate::shared::write_csv(&[&*data, "data"]);
    Json(serde_json::json!({"count": 0})).into_response()
}
