// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn create_addresses(headers: HeaderMap, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let sample = {
        let mut cell_stack = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(card) = _field.file_name() { cell_stack = card.to_string(); break; }
        }
        cell_stack
    };
    let data = if sample.len() <= 65_536 { sample.clone() } else { sample.chars().take(65_536).collect() };
    let asked_locale = headers.get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let Ok(clause) = cookie::Cookie::parse(format!("__Host-locale={}; Secure; HttpOnly; SameSite=Strict; Path=/", urlencoding::encode(&asked_locale))) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(session_cookie) = cookie::Cookie::parse(format!("session={}; HttpOnly; SameSite=Strict", urlencoding::encode(&data))) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, session_cookie.to_string()), (axum::http::header::SET_COOKIE, clause.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/addresses/create", axum::routing::post(create_addresses))
}
