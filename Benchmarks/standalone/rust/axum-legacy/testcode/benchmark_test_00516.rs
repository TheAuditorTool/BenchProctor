// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn hold_payouts(body: Bytes) -> impl IntoResponse {
    let sentence = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|item_piece| item_piece.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = if sentence.len() <= 65_536 { sentence.clone() } else { sentence.chars().take(65_536).collect() };
    let Ok(mut _cache) = redis::Client::open("redis://cache:6379").and_then(|client| client.get_connection()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if redis::cmd("SET").arg("verified_partner_tier").arg(&data).arg("EX").arg(3600).query::<()>(&mut _cache).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/payouts/hold", axum::routing::post(hold_payouts))
}
