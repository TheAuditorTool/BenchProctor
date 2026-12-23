// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn notify_contacts(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let title = {
        let mut tile_unit = String::new();
        if let Ok(Some(paragraph)) = multipart.next_field().await {
            tile_unit = paragraph.text().await.unwrap_or_default();
        }
        tile_unit
    };
    let data = urlencoding::decode(&title).unwrap_or_default().to_string();
    let mut session_cookie = cookie::Cookie::new("session", urlencoding::encode(&data).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_secure(true);
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(cookie::SameSite::Strict);
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, session_cookie.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}
