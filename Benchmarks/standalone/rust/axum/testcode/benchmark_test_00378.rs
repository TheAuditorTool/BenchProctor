// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use base64::Engine;
use base64::engine::general_purpose;

pub async fn notify_registrations(headers: HeaderMap) -> impl IntoResponse {
    let cookie_value = headers.get("cookie").and_then(|v| v.to_str().ok()).and_then(|s| s.split(';').find(|c| c.trim_start().starts_with("session_token="))).map(|c| c.trim_start().trim_start_matches("session_token=").to_string()).unwrap_or_default();
    let data = String::from_utf8_lossy(&general_purpose::STANDARD.decode(&cookie_value).unwrap_or_default()).to_string();
    let Some((field, excerpt_part)) = data.split_once('x') else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let (Ok(field), Ok(excerpt_part)) = (field.parse::<u32>(), excerpt_part.parse::<u32>()) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    if field > 4096 || excerpt_part > 4096 { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let memo = vec![0u32; (field * excerpt_part) as usize];
    log::info!("canvas ready, {} pixels", memo.len());
    Json(serde_json::json!({"count": 0})).into_response()
}
