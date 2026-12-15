// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn settle_tickets(headers: HeaderMap) -> impl IntoResponse {
    let accept_value = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut options = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    options.extend([("value", accept_value.clone())]);
    let data = options["value"].clone();
    let requested: u32 = data.parse().unwrap_or(0);
    let Some(count) = u32::try_from(u64::from(requested) * 4096).ok().filter(|bytes| *bytes <= 1 << 24) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let _buf: Vec<u8> = vec![0u8; count as usize];
    Json(serde_json::json!({"count": 0})).into_response()
}
