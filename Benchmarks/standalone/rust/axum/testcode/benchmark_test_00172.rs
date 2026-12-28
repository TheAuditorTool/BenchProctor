// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reserve_campaigns(headers: HeaderMap) -> impl IntoResponse {
    let row = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = row.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, OpeningKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 12 {
        let (outline_unit, sealed_body) = sealed.split_at(12);
        let (block, snapshot) = outline_unit.split_at(4);
        let title_item = Counter64Builder::new().identifier(<[u8; 4]>::try_from(block).unwrap_or_default()).counter(u64::from_be_bytes(snapshot.try_into().unwrap_or_default())).build();
        if let Ok(row_entry) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
            let mut summary_column = sealed_body.to_vec();
            if let Ok(plain) = OpeningKey::new(row_entry, title_item).open_in_place(Aad::empty(), &mut summary_column) {
                log::info!("archived token opened, {} bytes", plain.len());
            }
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
