// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn update_refunds(Path(path_id): Path<String>, headers: HeaderMap) -> impl IntoResponse {
    let clause = path_id.clone();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &clause });
    let data = clause.replace("\t", " ");
    let asked_timezone = headers.get("x-timezone").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let note_stack = cookie::Cookie::build(("__Secure-timezone", asked_timezone.clone())).secure(true).http_only(true).same_site(cookie::SameSite::Strict).build();
    let _cookie = cookie::Cookie::build(("session", data.clone())).http_only(true).same_site(cookie::SameSite::Strict).build();
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, _cookie.to_string()), (axum::http::header::SET_COOKIE, note_stack.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}
