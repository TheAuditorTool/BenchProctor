// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn cancel_surveys(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let multipart_value = {
        let mut _mv = String::new();
        if let Ok(Some(_field)) = multipart.next_field().await {
            _mv = _field.text().await.unwrap_or_default();
        }
        _mv
    };
    fn normalize(value: String) -> String { value.trim().to_string() }
    let data = normalize(multipart_value.clone());
    let mut session_cookie = cookie::Cookie::new("session", urlencoding::encode(&data).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_secure(true);
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(cookie::SameSite::Strict);
    return (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, session_cookie.to_string())]), Json(serde_json::json!({"count": 0}))).into_response();
}
