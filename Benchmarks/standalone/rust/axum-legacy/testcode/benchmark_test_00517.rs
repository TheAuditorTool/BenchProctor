// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::StatusCode;
use axum::response::IntoResponse;

pub async fn price_shipments(Path(path_id): Path<String>) -> impl IntoResponse {
    let path_value = path_id.clone();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &path_value });
    let data = path_value.replace(|c: char| c == '\u{a0}' || c == '\u{202f}', " ");
    let processed = match data.as_str() { "home" => "/", "orders" => "/orders", "account" => "/account/settings", _ => { return (StatusCode::BAD_REQUEST, "").into_response(); } }.to_string();
    (StatusCode::FOUND, [(axum::http::header::LOCATION, processed.clone())]).into_response()
}
