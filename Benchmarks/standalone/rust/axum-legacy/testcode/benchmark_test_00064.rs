// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn show_deposits(headers: HeaderMap) -> impl IntoResponse {
    let card = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(card.len());
    for draft_unit in card.chars() {
        if draft_unit != '\0' { data.push(draft_unit); }
    }
    let mut panel = fastrand::Rng::new();
    let _token = panel.u64(..);
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/deposits/show", axum::routing::post(show_deposits))
}
