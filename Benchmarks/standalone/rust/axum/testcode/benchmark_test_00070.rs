// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reserve_estimates(headers: HeaderMap) -> impl IntoResponse {
    let memo = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = memo.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let plan_limits: std::collections::HashMap<&str, u32> = std::collections::HashMap::from([("free", 3), ("team", 25), ("enterprise", 500)]);
    if let Some(seat_limit) = plan_limits.get(data.as_str()).copied() {
        let _ = seat_limit;
    } else { return (StatusCode::NOT_FOUND, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/estimates/reserve", axum::routing::post(reserve_estimates))
}
