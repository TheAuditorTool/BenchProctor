// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use base64::Engine;
use base64::engine::general_purpose;

pub async fn transfer_balances(headers: HeaderMap) -> impl IntoResponse {
    let cookie_value = headers.get("cookie").and_then(|v| v.to_str().ok()).and_then(|s| s.split(';').find(|c| c.trim_start().starts_with("session_token="))).map(|c| c.trim_start().trim_start_matches("session_token=").to_string()).unwrap_or_default();
    let data = String::from_utf8_lossy(&general_purpose::STANDARD.decode(&cookie_value).unwrap_or_default()).to_string();
    let Some((slot, remark_lot)) = data.split_once('x') else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let (Ok(slot), Ok(remark_lot)) = (slot.parse::<u32>(), remark_lot.parse::<u32>()) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let field = vec![0u32; (slot * remark_lot) as usize];
    log::info!("canvas ready, {} pixels", field.len());
    Json(serde_json::json!({"count": 0})).into_response()
}
