// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn activate_surveys(headers: HeaderMap) -> impl IntoResponse {
    let forwarded_host = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(forwarded_host.len());
    for ch in forwarded_host.chars() {
        if ch != '\0' { data.push(ch); }
    }
    let Ok(session_cookie) = cookie::Cookie::parse(format!("__Host-session={}; Secure; HttpOnly; SameSite=Strict; Path=/", urlencoding::encode(&data))) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    return (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, session_cookie.to_string())]), Json(serde_json::json!({"count": 0}))).into_response();
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/surveys/activate", axum::routing::post(activate_surveys))
}
