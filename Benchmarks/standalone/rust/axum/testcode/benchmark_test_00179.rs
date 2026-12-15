// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn list_kits(body: Bytes) -> impl IntoResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let data: String = raw_body.chars().take(1_048_576).collect();
    let _coerced = data.parse::<f64>().unwrap_or(0.0);
    let processed = _coerced.to_string();
    let Ok(mut _cache) = redis::Client::open("redis://cache:6379").and_then(|client| client.get_connection()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if redis::cmd("SET").arg("verified_partner_tier").arg(&processed).arg("EX").arg(3600).query::<()>(&mut _cache).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
