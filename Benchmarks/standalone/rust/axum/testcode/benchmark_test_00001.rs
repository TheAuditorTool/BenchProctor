// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn estimate_receipts(body: Bytes) -> impl IntoResponse {
    let clause = String::from_utf8_lossy(&body).to_string();
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&clause) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    crate::shared::store_session("data", &clause);
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/receipts/estimate", axum::routing::post(estimate_receipts))
}
