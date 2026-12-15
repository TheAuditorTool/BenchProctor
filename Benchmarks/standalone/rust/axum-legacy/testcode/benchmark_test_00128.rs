// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn resume_coupons(headers: HeaderMap) -> impl IntoResponse {
    let forwarded_ip = headers.get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &forwarded_ip });
    let data = forwarded_ip.replace("\t", " ");
    let Some((width, height)) = data.split_once('x') else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let (Ok(width), Ok(height)) = (width.parse::<u32>(), height.parse::<u32>()) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Some(pixel_count) = width.checked_mul(height).filter(|count| *count <= 1 << 24) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let _pixels = vec![0u32; pixel_count as usize];
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/coupons/resume", axum::routing::post(resume_coupons))
}
