// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn extend_coupons(headers: HeaderMap) -> impl IntoResponse {
    let detail = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &detail });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", detail).ok();
    let mut excerpt_tile = aws_lc_rs::digest::Context::new(&aws_lc_rs::digest::SHA3_256);
    excerpt_tile.update(data.as_bytes());
    let _ = excerpt_tile.finish();
    Json(serde_json::json!({"count": 0})).into_response()
}
