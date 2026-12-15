// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn publish_inspections(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let upload_name = {
        let mut _fname = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(_f) = _field.file_name() { _fname = _f.to_string(); break; }
        }
        _fname
    };
    let data = format!("{:.65535}", upload_name);
    let mut session_cookie = cookie::Cookie::new("__Secure-session", urlencoding::encode(&data).into_owned());
    session_cookie.set_path("/");
    session_cookie.set_secure(true);
    session_cookie.set_http_only(true);
    session_cookie.set_same_site(cookie::SameSite::Strict);
    return (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, session_cookie.to_string())]), Json(serde_json::json!({"count": 0}))).into_response();
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/inspections/publish", axum::routing::post(publish_inspections))
}
