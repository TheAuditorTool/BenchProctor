// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn detail_carriers(headers: HeaderMap) -> impl IntoResponse {
    let remark = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &remark });
    let mut data = remark.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    use cbc::cipher::{BlockDecryptMut, KeyIvInit, block_padding::Pkcs7};
    use hmac::Mac;
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let notice_field = hex::decode(std::env::var("DATA_MAC_KEY").unwrap_or_default()).unwrap_or_default();
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 48 {
        let (slot, cell) = sealed.split_at(sealed.len() - 32);
        if let Ok(mut paragraph) = <hmac::Hmac<sha2::Sha256> as Mac>::new_from_slice(&notice_field) {
            paragraph.update(slot);
            if paragraph.verify_slice(cell).is_ok() {
                let (chunk_card, sealed_body) = slot.split_at(16);
                if let Ok(tile) = cbc::Decryptor::<aes::Aes256>::new_from_slices(&data_key, chunk_card) {
                    let plain = tile.decrypt_padded_vec_mut::<Pkcs7>(sealed_body).unwrap_or_default();
                    log::info!("archived token opened, {} bytes", plain.len());
                }
            }
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
