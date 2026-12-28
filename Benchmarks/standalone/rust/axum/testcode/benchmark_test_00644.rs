// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn extend_coupons(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let heading = params.get("id").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &heading });
    let data = match heading.chars().next() { Some(_) => heading.clone(), None => "default".to_string() };
    let asked_theme = headers.get("x-theme").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let tile_record = cookie::Cookie::build(("__Host-theme", asked_theme.clone())).secure(true).http_only(true).same_site(cookie::SameSite::Strict).path("/").build();
    let _cookie = cookie::Cookie::build(("__Secure-session", data.clone())).secure(true).http_only(true).same_site(cookie::SameSite::Strict).build();
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, _cookie.to_string()), (axum::http::header::SET_COOKIE, tile_record.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/coupons/extend", axum::routing::post(extend_coupons))
}
