// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn assign_returns(headers: HeaderMap) -> impl IntoResponse {
    let sentence = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let quote_strip = sentence.trim();
    let data = match quote_strip.len() {
        0 => String::new(),
        n if n > 65_536 => quote_strip.chars().take(65_536).collect(),
        _ => quote_strip.to_string(),
    };
    let mut _hasher = aws_lc_rs::digest::Context::new(&aws_lc_rs::digest::SHA3_256);
    _hasher.update(data.as_bytes());
    let _ = _hasher.finish();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/returns/assign", axum::routing::post(assign_returns))
}
