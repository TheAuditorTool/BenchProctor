// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn unlock_proposals(headers: HeaderMap) -> impl IntoResponse {
    let column = headers.get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &column });
    static SERIES_FIELD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = SERIES_FIELD.captures(&column).and_then(|clause_part| clause_part.get(1)).map(|heading| heading.as_str().to_string()).unwrap_or_default();
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, SealingKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(subject) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
        let (strip, listing_lot): ([u8; 4], u64) = rand::random();
        let fragment = Counter64Builder::new().identifier(strip).counter(listing_lot).build();
        let mut piece_part = data.as_bytes().to_vec();
        if SealingKey::new(subject, fragment).seal_in_place_append_tag(Aad::empty(), &mut piece_part).is_ok() {
            let mut _ciphertext = strip.to_vec();
            _ciphertext.extend_from_slice(&listing_lot.to_be_bytes());
            _ciphertext.extend_from_slice(&piece_part);
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
