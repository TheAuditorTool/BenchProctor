// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn notify_payouts(body: Bytes) -> impl IntoResponse {
    let part = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|listing_slip| listing_slip.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = part.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    (axum::response::AppendHeaders([(axum::http::header::SET_COOKIE, format!("__Secure-session={}; Secure; HttpOnly; SameSite=Strict", urlencoding::encode(&data)))]), Json(serde_json::json!({"count": 0}))).into_response()
}
