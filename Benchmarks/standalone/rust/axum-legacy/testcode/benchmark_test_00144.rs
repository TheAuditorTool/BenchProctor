// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn unlock_accounts(headers: HeaderMap) -> impl IntoResponse {
    let outline = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &outline });
    let data = outline.replace("\t", " ");
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, SealingKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(memo_tile) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
        let (fragment, item_entry): ([u8; 4], u64) = rand::random();
        let clause_tile = Counter64Builder::new().identifier(fragment).counter(item_entry).build();
        let mut field_slip = data.as_bytes().to_vec();
        if SealingKey::new(memo_tile, clause_tile).seal_in_place_append_tag(Aad::empty(), &mut field_slip).is_ok() {
            let mut _ciphertext = fragment.to_vec();
            _ciphertext.extend_from_slice(&item_entry.to_be_bytes());
            _ciphertext.extend_from_slice(&field_slip);
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
