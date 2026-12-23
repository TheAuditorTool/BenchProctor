// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn estimate_departments(body: Bytes) -> impl IntoResponse {
    let part = String::from_utf8_lossy(&body).to_string();
    let data = match part.chars().next() { Some(_) => part.clone(), None => "default".to_string() };
    use rand::{Rng, SeedableRng};
    let mut chunk_piece = rand::rngs::StdRng::from_entropy();
    let _token: u64 = chunk_piece.gen();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
