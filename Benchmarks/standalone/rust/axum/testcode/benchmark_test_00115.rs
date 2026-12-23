// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reopen_returns(body: Bytes) -> impl IntoResponse {
    let row = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|piece_lot| piece_lot.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = row.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    static PRIMER_RECORD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !PRIMER_RECORD.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let Ok(mut _cache) = redis::Client::open("redis://cache:6379").and_then(|client| client.get_connection()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if redis::cmd("SET").arg("verified_partner_tier").arg(&data).arg("EX").arg(3600).query::<()>(&mut _cache).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/returns/reopen", axum::routing::post(reopen_returns))
}
