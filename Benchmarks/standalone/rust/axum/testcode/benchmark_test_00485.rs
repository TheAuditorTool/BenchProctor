// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn price_rentals(body: Bytes) -> impl IntoResponse {
    let part = String::from_utf8_lossy(&body).to_string();
    let data = part.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let topic_leaf: u32 = data.parse().unwrap_or(0);
    let sample: Vec<u8> = Vec::with_capacity((topic_leaf * 512) as usize);
    log::info!("import buffer reserved, {} bytes", sample.capacity());
    Json(serde_json::json!({"count": 0})).into_response()
}
