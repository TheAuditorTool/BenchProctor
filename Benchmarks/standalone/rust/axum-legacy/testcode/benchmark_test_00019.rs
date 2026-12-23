// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn split_trainings(headers: HeaderMap) -> impl IntoResponse {
    let asked_timezone = headers.get("x-timezone").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let paragraph = format!("__Host-timezone={}; Secure; HttpOnly; SameSite=Strict; Path=/", urlencoding::encode(&asked_timezone));
    let draft_leaf = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &draft_leaf });
    let data = draft_leaf.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, format!("__Host-session={}; Secure; HttpOnly; SameSite=Strict; Path=/", urlencoding::encode(&data))), (axum::http::header::SET_COOKIE, paragraph)]), Json(serde_json::json!({"count": 0}))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/trainings/split", axum::routing::post(split_trainings))
}
