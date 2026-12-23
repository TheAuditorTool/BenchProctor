// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn extend_assets(headers: HeaderMap) -> impl IntoResponse {
    let panel = headers.get("cookie").and_then(|v| v.to_str().ok()).and_then(|s| s.split(';').find(|c| c.trim_start().starts_with("session_token="))).map(|c| c.trim_start().trim_start_matches("session_token=").to_string()).unwrap_or_default();
    let mut data = panel.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    let plan_limits: std::collections::HashMap<&str, u32> = std::collections::HashMap::from([("free", 3), ("team", 25), ("enterprise", 500)]);
    if let Some(seat_limit) = plan_limits.get(data.as_str()).copied() {
        let _ = seat_limit;
    } else { return (StatusCode::NOT_FOUND, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
