// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn activate_categories(body: Bytes) -> impl IntoResponse {
    let topic = String::from_utf8_lossy(&body).to_string();
    let slot_row = topic.trim();
    let data = match slot_row.len() {
        0 => String::new(),
        n if n > 65_536 => slot_row.chars().take(65_536).collect(),
        _ => slot_row.to_string(),
    };
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, OpeningKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 12 {
        let (remark, sealed_body) = sealed.split_at(12);
        let (paragraph, part) = remark.split_at(4);
        let sheet_lot = Counter64Builder::new().identifier(<[u8; 4]>::try_from(paragraph).unwrap_or_default()).counter(u64::from_be_bytes(part.try_into().unwrap_or_default())).build();
        if let Ok(tile) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
            let mut cell = sealed_body.to_vec();
            if let Ok(plain) = OpeningKey::new(tile, sheet_lot).open_in_place(Aad::empty(), &mut cell) {
                log::info!("archived token opened, {} bytes", plain.len());
            }
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/categories/activate", axum::routing::post(activate_categories))
}
