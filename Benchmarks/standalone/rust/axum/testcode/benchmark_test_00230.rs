// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn price_parcels(headers: HeaderMap) -> impl IntoResponse {
    let referer_value = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &referer_value });
    let (data, had_bom) = match referer_value.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (referer_value.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    return (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, format!("__Secure-session={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&data)))]), Json(serde_json::json!({"count": 0}))).into_response();
}
