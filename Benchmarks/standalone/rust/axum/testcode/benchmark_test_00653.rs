// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn detail_trips(Path(path_id): Path<String>) -> impl IntoResponse {
    let path_value = path_id.clone();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &path_value });
    fn normalize(value: String) -> String { value.trim().to_string() }
    let data = normalize(path_value.clone());
    let Some((width, height)) = data.split_once('x') else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let (Ok(width), Ok(height)) = (width.parse::<u32>(), height.parse::<u32>()) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Some(pixel_count) = width.checked_mul(height).filter(|count| *count <= 1 << 24) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let _pixels = vec![0u32; pixel_count as usize];
    Json(serde_json::json!({"count": 0})).into_response()
}
