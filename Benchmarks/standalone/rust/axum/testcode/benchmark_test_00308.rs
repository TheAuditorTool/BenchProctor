// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn archive_prescriptions(headers: HeaderMap) -> impl IntoResponse {
    let paragraph = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &paragraph });
    struct PamphletPart { value: String }
    let PamphletPart { value: data } = PamphletPart { value: paragraph.clone() };
    (StatusCode::FOUND, [(axum::http::header::LOCATION, data.clone())]).into_response()
}
