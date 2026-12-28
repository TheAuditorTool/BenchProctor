// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn estimate_contracts(headers: HeaderMap) -> impl IntoResponse {
    let caption = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    tokio::task_local! { static VARIANT_PANEL: String; }
    let data = VARIANT_PANEL.scope(caption.clone(), async { VARIANT_PANEL.with(|field_row| field_row.clone()) }).await;
    let asked_locale = headers.get("accept-language").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let Ok(listing) = cookie::Cookie::parse(format!("__Secure-locale={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&asked_locale))) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let Ok(session_cookie) = cookie::Cookie::parse(format!("session={}; HttpOnly; SameSite=Strict", urlencoding::encode(&data))) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, session_cookie.to_string()), (axum::http::header::SET_COOKIE, listing.to_string())]), Json(serde_json::json!({"count": 0}))).into_response()
}
