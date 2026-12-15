// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn publish_positions(body: Bytes) -> impl IntoResponse {
    let xml_value = String::from_utf8_lossy(&body).to_string();
    let data: String = xml_value.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| xml_value.clone());
    let _coerced = data.parse::<f64>().unwrap_or(0.0);
    let processed = _coerced.to_string();
    eprintln!("User action: {}", processed);
    Json(serde_json::json!({"count": 0})).into_response()
}
