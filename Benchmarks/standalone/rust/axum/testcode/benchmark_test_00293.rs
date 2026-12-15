// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn extend_deliveries(body: Bytes) -> impl IntoResponse {
    let xml_value = String::from_utf8_lossy(&body).to_string();
    let data = if xml_value.len() <= 65_536 { xml_value.clone() } else { xml_value.chars().take(65_536).collect() };
    let _coerced = data.parse::<f64>().unwrap_or(0.0);
    let processed = _coerced.to_string();
    eprintln!("User action: {}", processed);
    Json(serde_json::json!({"count": 0})).into_response()
}
