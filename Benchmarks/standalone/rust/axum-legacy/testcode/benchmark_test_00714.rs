// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn tally_allocations(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let slot = {
        let mut extent_group = String::new();
        if let Ok(Some(record)) = multipart.next_field().await {
            extent_group = record.text().await.unwrap_or_default();
        }
        extent_group
    };
    let data = urlencoding::decode(&slot).unwrap_or_default().to_string();
    let mut session_cookie = cookie::Cookie::new("session", urlencoding::encode(&data).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(cookie::SameSite::Strict);
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, session_cookie.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}
