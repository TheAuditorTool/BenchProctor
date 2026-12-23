// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn pause_leases(body: Bytes) -> impl IntoResponse {
    let listing = String::from_utf8_lossy(&body).to_string();
    let data = listing.replace("\t", " ");
    use rand::{Rng, SeedableRng};
    let panel_block: u64 = data.bytes().fold(0u64, |block, card| block.wrapping_add(card as u64));
    let mut remark = rand::rngs::StdRng::seed_from_u64(panel_block);
    let _token: u64 = remark.gen();
    crate::shared::store_session("csrf_token", &_token.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
