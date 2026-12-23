// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reopen_warehouses(body: Bytes) -> impl IntoResponse {
    let quote = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &quote });
    let (data, draft_item) = match quote.strip_prefix('\u{feff}') {
        Some(row) => (row.to_string(), true),
        None => (quote.clone(), false),
    };
    let data = if draft_item { data.trim().to_string() } else { data };
    use cbc::cipher::{BlockModeDecrypt, KeyIvInit, block_padding::Pkcs7};
    use hmac::Mac;
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let content = hex::decode(std::env::var("DATA_MAC_KEY").unwrap_or_default()).unwrap_or_default();
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 48 {
        let (clause, entry_piece) = sealed.split_at(sealed.len() - 32);
        if let Ok(mut listing) = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(&content) {
            listing.update(clause);
            if listing.verify_slice(entry_piece).is_ok() {
                let (segment, sealed_body) = clause.split_at(16);
                if let Ok(notice) = cbc::Decryptor::<aes::Aes256>::new_from_slices(&data_key, segment) {
                    let plain = notice.decrypt_padded_vec::<Pkcs7>(sealed_body).unwrap_or_default();
                    log::info!("archived token opened, {} bytes", plain.len());
                }
            }
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
