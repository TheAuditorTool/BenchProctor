// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn settle_trips(body: Bytes) -> impl IntoResponse {
    let block = String::from_utf8_lossy(&body).to_string();
    let mut data = String::with_capacity(block.len());
    for extent_line in block.chars() {
        if extent_line != '\0' { data.push(extent_line); }
    }
    use rand::{Rng, SeedableRng};
    let mut cell = rand::rngs::StdRng::from_entropy();
    let _token: u64 = cell.gen();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
