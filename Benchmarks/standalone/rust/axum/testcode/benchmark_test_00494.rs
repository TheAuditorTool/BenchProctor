// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Path;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn archive_programs(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    let heading = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &heading });
    struct Submission { value: String }
    let Submission { value: data } = Submission { value: heading.clone() };
    let asked_theme = headers.get("x-theme").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let topic_panel = format!("theme={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&asked_theme));
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, format!("__Host-session={}; Secure; HttpOnly; SameSite=Strict; Path=/", urlencoding::encode(&data))), (axum::http::header::SET_COOKIE, topic_panel)]), Json(serde_json::json!({"count": 0}))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/programs/archive", axum::routing::post(archive_programs))
}
