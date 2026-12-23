// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn hold_tasks(body: Bytes) -> impl IntoResponse {
    let remark = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|panel_field| panel_field.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    static WHOLE_VALUE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = WHOLE_VALUE.captures(&remark).and_then(|found| found.get(1)).map(|group| group.as_str().to_string()).unwrap_or_default();
    let Ok(session_cookie) = cookie::Cookie::parse(format!("session={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&data))) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, session_cookie.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}
