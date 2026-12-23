// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn rank_devices(headers: HeaderMap, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let notice = {
        let mut row_line = String::new();
        if let Ok(Some(segment)) = multipart.next_field().await {
            row_line = segment.text().await.unwrap_or_default();
        }
        row_line
    };
    let data: String = notice.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| notice.clone());
    let asked_timezone = headers.get("x-timezone").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let subject = cookie::Cookie::build(("__Secure-timezone", asked_timezone.clone())).secure(true).http_only(true).same_site(cookie::SameSite::Strict).build();
    let _cookie = cookie::Cookie::build(("session", data.clone())).http_only(true).same_site(cookie::SameSite::Strict).build();
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, _cookie.to_string()), (axum::http::header::SET_COOKIE, subject.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}
