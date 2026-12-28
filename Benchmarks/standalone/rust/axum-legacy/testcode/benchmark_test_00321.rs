// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn estimate_returns(headers: HeaderMap) -> impl IntoResponse {
    let quote = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    static WHOLE_VALUE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = WHOLE_VALUE.captures(&quote).and_then(|found| found.get(1)).map(|group| group.as_str().to_string()).unwrap_or_default();
    let mut _hasher = aws_lc_rs::digest::Context::new(&aws_lc_rs::digest::SHA3_256);
    _hasher.update(data.as_bytes());
    let _ = _hasher.finish();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/returns/estimate", axum::routing::post(estimate_returns))
}
