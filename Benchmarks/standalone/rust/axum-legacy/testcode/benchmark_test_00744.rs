// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn update_addresses(body: Bytes) -> impl IntoResponse {
    let display_name = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = match display_name.chars().next() { Some(_) => display_name.clone(), None => "default".to_string() };
    let panel = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    eprintln!("User action: {}", panel);
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/addresses/update", axum::routing::post(update_addresses))
}
