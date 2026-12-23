// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn reserve_kits(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let asked_theme = headers.get("x-theme").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut slot = cookie::Cookie::new("__Host-theme", urlencoding::encode(&asked_theme).into_owned());
    slot.set_path("/");
    slot.set_secure(true);
    slot.set_http_only(true);
    slot.set_same_site(cookie::SameSite::Strict);
    let entry_slip = params.get("id").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &entry_slip });
    fn normalize(value: String) -> String { value.trim().to_string() }
    let data = normalize(entry_slip.clone());
    let mut session_cookie = cookie::Cookie::new("session", urlencoding::encode(&data).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(cookie::SameSite::Strict);
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, session_cookie.to_string()), (axum::http::header::SET_COOKIE, slot.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/kits/reserve", axum::routing::post(reserve_kits))
}
