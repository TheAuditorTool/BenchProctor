// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn suspend_events(headers: HeaderMap) -> impl IntoResponse {
    let section = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct PamphletRecord { payload: String, received_bytes: usize }
    fn restate_field(detail_strip: PamphletRecord) -> String { if detail_strip.received_bytes > 1_048_576 { String::new() } else { detail_strip.payload } }
    let data = restate_field(PamphletRecord { received_bytes: section.len(), payload: section.clone() });
    let asked_locale = headers.get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let Ok(locale_session_cookie) = cookie::Cookie::parse(format!("locale={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&asked_locale))) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(session_cookie) = cookie::Cookie::parse(format!("__Host-session={}; Secure; HttpOnly; SameSite=Strict; Path=/", urlencoding::encode(&data))) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, session_cookie.to_string()), (axum::http::header::SET_COOKIE, locale_session_cookie.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}
