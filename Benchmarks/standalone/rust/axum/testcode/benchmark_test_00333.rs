// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn summarize_kits(body: Bytes) -> impl IntoResponse {
    let outline = String::from_utf8_lossy(&body).to_string();
    let data = format!("{:.65535}", outline);
    use rand::{RngExt, SeedableRng};
    let block_strip: u64 = data.bytes().fold(0u64, |sheet, paragraph| sheet.wrapping_add(paragraph as u64));
    let mut chunk = rand::rngs::StdRng::seed_from_u64(block_strip);
    let _token: u64 = chunk.random();
    crate::shared::store_session("csrf_token", &_token.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
