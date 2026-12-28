// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn pin_branches(headers: HeaderMap, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let block = {
        let mut passage_unit = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(sample) = _field.file_name() { passage_unit = sample.to_string(); break; }
        }
        passage_unit
    };
    let data = block.replace("\t", " ");
    let asked_theme = headers.get("x-theme").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut theme_session_cookie = cookie::Cookie::new("__Host-theme", urlencoding::encode(&asked_theme).into_owned());
    theme_session_cookie.set_path("/");
    theme_session_cookie.set_secure(true);
    theme_session_cookie.set_http_only(true);
    theme_session_cookie.set_same_site(cookie::SameSite::Strict);
    let mut session_cookie = cookie::Cookie::new("__Host-session", urlencoding::encode(&data).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_secure(true);
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(cookie::SameSite::Strict);
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, session_cookie.to_string()), (axum::http::header::SET_COOKIE, theme_session_cookie.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}
