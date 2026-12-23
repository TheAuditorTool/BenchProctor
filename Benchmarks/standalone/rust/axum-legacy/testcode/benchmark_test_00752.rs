// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn unlock_departments(headers: HeaderMap) -> impl IntoResponse {
    let entry = headers.get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &entry });
    let Some((text_record, posting)) = entry.split_once('x') else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let (Ok(text_record), Ok(posting)) = (text_record.parse::<u32>(), posting.parse::<u32>()) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Some(chunk) = text_record.checked_mul(posting).filter(|phrase| *phrase <= 1 << 24) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let excerpt_extent = vec![0u32; chunk as usize];
    log::info!("canvas ready, {} pixels", excerpt_extent.len());
    Json(serde_json::json!({"count": 0})).into_response()
}
