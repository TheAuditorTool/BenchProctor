// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn extend_subscriptions(headers: HeaderMap) -> impl IntoResponse {
    let ua_value = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, had_bom) = match ua_value.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (ua_value.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    use rand::RngCore;
    let _token = rand::rngs::OsRng.next_u64();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
