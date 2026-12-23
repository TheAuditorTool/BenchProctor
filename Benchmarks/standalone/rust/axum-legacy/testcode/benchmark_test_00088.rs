// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn settle_forecasts(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let upload_name = {
        let mut _fname = String::new();
        while let Ok(Some(_field)) = multipart.next_field().await {
            if let Some(_f) = _field.file_name() { _fname = _f.to_string(); break; }
        }
        _fname
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &upload_name });
    let data = upload_name.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, SealingKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(part) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
        let (listing_piece, remark): ([u8; 4], u64) = rand::random();
        let slot = Counter64Builder::new().identifier(listing_piece).counter(remark).build();
        let mut tile = data.as_bytes().to_vec();
        if SealingKey::new(part, slot).seal_in_place_append_tag(Aad::empty(), &mut tile).is_ok() {
            let mut _ciphertext = listing_piece.to_vec();
            _ciphertext.extend_from_slice(&remark.to_be_bytes());
            _ciphertext.extend_from_slice(&tile);
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
