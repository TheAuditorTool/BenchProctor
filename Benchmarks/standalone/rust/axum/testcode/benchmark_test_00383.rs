// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn split_estimates(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let segment = params.get("id").cloned().unwrap_or_default();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", segment).ok();
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, OpeningKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 12 {
        let (piece_lot, sealed_body) = sealed.split_at(12);
        let (notice, clause) = piece_lot.split_at(4);
        let content = Counter64Builder::new().identifier(<[u8; 4]>::try_from(notice).unwrap_or_default()).counter(u64::from_be_bytes(clause.try_into().unwrap_or_default())).build();
        if let Ok(segment_field) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
            let mut listing = sealed_body.to_vec();
            if let Ok(plain) = OpeningKey::new(segment_field, content).open_in_place(Aad::empty(), &mut listing) {
                log::info!("archived token opened, {} bytes", plain.len());
            }
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
