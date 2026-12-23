// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reassign_warehouses(body: Bytes) -> impl IntoResponse {
    let tag_field = url::form_urlencoded::parse(&body).filter(|(key, _)| key == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &tag_field });
    let Some((extent, detail_item)) = tag_field.split_once('x') else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let (Ok(extent), Ok(detail_item)) = (extent.parse::<u32>(), detail_item.parse::<u32>()) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let portion = vec![0u32; (extent * detail_item) as usize];
    log::info!("canvas ready, {} pixels", portion.len());
    Json(serde_json::json!({"count": 0})).into_response()
}
