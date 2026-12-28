// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn list_shifts(headers: HeaderMap) -> impl IntoResponse {
    let record = headers.get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct ChronicleUnit { payload: String, received_bytes: usize }
    fn convert_stack(sample_leaf: ChronicleUnit) -> String { if sample_leaf.received_bytes > 1_048_576 { String::new() } else { sample_leaf.payload } }
    let data = convert_stack(ChronicleUnit { received_bytes: record.len(), payload: record.clone() });
    let _ = aws_lc_rs::digest::digest(&aws_lc_rs::digest::SHA3_256, data.as_bytes());
    Json(serde_json::json!({"count": 0})).into_response()
}
