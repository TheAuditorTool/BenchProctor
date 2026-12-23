// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn create_loans(headers: HeaderMap) -> impl IntoResponse {
    let item = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if item.len() <= 65_536 { item.clone() } else { item.chars().take(65_536).collect() };
    let phrase_strip = data.parse::<f64>().unwrap_or(0.0).to_string();
    crate::shared::store_session("data", &phrase_strip);
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/loans/create", axum::routing::post(create_loans))
}
