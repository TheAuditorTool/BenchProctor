// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn list_benefits(body: Bytes) -> impl IntoResponse {
    let block = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &block });
    let data = format!("{:.65535}", block);
    use cbc::cipher::{BlockModeDecrypt, KeyIvInit, block_padding::Pkcs7};
    use hmac::Mac;
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let text_stack = hex::decode(std::env::var("DATA_MAC_KEY").unwrap_or_default()).unwrap_or_default();
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 48 {
        let (snapshot, summary_stack) = sealed.split_at(sealed.len() - 32);
        if let Ok(mut sample_page) = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(&text_stack) {
            sample_page.update(snapshot);
            if sample_page.verify_slice(summary_stack).is_ok() {
                let (posting_piece, sealed_body) = snapshot.split_at(16);
                if let Ok(piece_slip) = cbc::Decryptor::<aes::Aes256>::new_from_slices(&data_key, posting_piece) {
                    let plain = piece_slip.decrypt_padded_vec::<Pkcs7>(sealed_body).unwrap_or_default();
                    log::info!("archived token opened, {} bytes", plain.len());
                }
            }
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
