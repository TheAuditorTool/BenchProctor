// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn confirm_forecasts(Path(path_id): Path<String>, headers: HeaderMap) -> impl IntoResponse {
    let asked_locale = headers.get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let listing = cookie::Cookie::build(("locale", asked_locale.clone())).secure(true).http_only(true).same_site(cookie::SameSite::Strict).build();
    let title_record = path_id.clone();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &title_record });
    let data = title_record.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let _cookie = cookie::Cookie::build(("__Host-session", data.clone())).secure(true).http_only(true).same_site(cookie::SameSite::Strict).path("/").build();
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, _cookie.to_string()), (axum::http::header::SET_COOKIE, listing.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}
