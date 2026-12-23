// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn activate_returns(headers: HeaderMap) -> impl IntoResponse {
    let slot = headers.get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let draft_unit = std::collections::HashMap::from([("value", slot.clone())]);
    let data = draft_unit.get("value").cloned().unwrap_or_default();
    use sha2::Digest;
    let _ = sha2::Sha256::digest(data.as_bytes());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/returns/activate", axum::routing::post(activate_returns))
}
