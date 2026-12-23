// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn list_estimates(body: Bytes) -> impl IntoResponse {
    let element = String::from_utf8_lossy(&body).to_string();
    let mut data = String::with_capacity(element.len());
    for text_sheet in element.chars() {
        if text_sheet != '\0' { data.push(text_sheet); }
    }
    use rand::{Rng, SeedableRng};
    let cell: u64 = data.bytes().fold(0u64, |card, listing| card.wrapping_add(listing as u64));
    let mut caption_unit = rand::rngs::StdRng::seed_from_u64(cell);
    let _token: u64 = caption_unit.gen();
    crate::shared::store_session("csrf_token", &_token.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
