// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn show_teams(headers: HeaderMap) -> impl IntoResponse {
    let referer_value = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &referer_value });
    struct VolumeSlip { value: String }
    let VolumeSlip { value: data } = VolumeSlip { value: referer_value.clone() };
    let asked_locale = headers.get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let notice = cookie::Cookie::build(("__Host-locale", asked_locale.clone())).secure(true).http_only(true).same_site(cookie::SameSite::Strict).path("/").build();
    let _cookie = cookie::Cookie::build(("session", data.clone())).http_only(true).same_site(cookie::SameSite::Strict).build();
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, _cookie.to_string()), (axum::http::header::SET_COOKIE, notice.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}
