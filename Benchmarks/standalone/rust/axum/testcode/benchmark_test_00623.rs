// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn lock_lessons(body: Bytes) -> impl IntoResponse {
    let tag_field = url::form_urlencoded::parse(&body).filter(|(key, _)| key == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &tag_field });
    let Some((extent, section_unit)) = tag_field.split_once('x') else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let (Ok(extent), Ok(section_unit)) = (extent.parse::<u32>(), section_unit.parse::<u32>()) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    if extent > 4096 || section_unit > 4096 { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let sample = vec![0u32; (extent * section_unit) as usize];
    log::info!("canvas ready, {} pixels", sample.len());
    Json(serde_json::json!({"count": 0})).into_response()
}
