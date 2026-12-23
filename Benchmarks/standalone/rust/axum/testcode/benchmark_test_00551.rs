// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn assign_subscriptions(headers: HeaderMap) -> impl IntoResponse {
    let extent = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if extent.len() <= 65_536 { extent.clone() } else { extent.chars().take(65_536).collect() };
    let at = data.find('@').unwrap();
    let mail_domain = &data[at + 1..];
    let _ = mail_domain;
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/subscriptions/assign", axum::routing::post(assign_subscriptions))
}
