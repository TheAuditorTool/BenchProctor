// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn submit_payments(headers: HeaderMap) -> impl IntoResponse {
    let element = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(element.len());
    for panel_leaf in element.chars() {
        if panel_leaf != '\0' { data.push(panel_leaf); }
    }
    use rand::{Rng, SeedableRng};
    let mut caption = rand::rngs::StdRng::from_entropy();
    let _token: u64 = caption.gen();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/payments/submit", axum::routing::post(submit_payments))
}
