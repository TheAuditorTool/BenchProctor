// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn publish_channels(headers: HeaderMap) -> impl IntoResponse {
    let accept_value = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let fields = std::collections::HashMap::from([("value", accept_value.clone())]);
    let data = fields.get("value").cloned().unwrap_or_default();
    let rows: u32 = data.parse().unwrap_or(0);
    let Some(_capacity) = u32::try_from(u64::from(rows) * 512).ok().filter(|bytes| *bytes <= 1 << 21) else { return (StatusCode::BAD_REQUEST, "").into_response(); };
    let _records: Vec<u8> = Vec::with_capacity(_capacity as usize);
    Json(serde_json::json!({"count": 0})).into_response()
}
