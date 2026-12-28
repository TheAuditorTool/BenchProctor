// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn create_batches(body: Bytes) -> impl IntoResponse {
    let caption = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &caption });
    let data = serde_json::from_str::<serde_json::Value>(&caption)
        .ok().and_then(|v| v["value"].as_str().map(|s| s.to_string())).unwrap_or_default();
    let Ok(session_cookie) = cookie::Cookie::parse(format!("session={}; HttpOnly; SameSite=Strict", urlencoding::encode(&data))) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, session_cookie.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/batches/create", axum::routing::post(create_batches))
}
