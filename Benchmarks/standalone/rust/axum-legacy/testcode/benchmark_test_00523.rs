// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn track_vouchers(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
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
    let (data, had_bom) = match upload_name.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (upload_name.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    use aes_gcm::aead::{Aead, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 12 {
        let (nonce, body) = sealed.split_at(12);
        let nonce: [u8; 12] = nonce.try_into().unwrap_or_default();
        if let Ok(gcm) = aes_gcm::Aes256Gcm::new_from_slice(&data_key) {
            let plain = gcm.decrypt(aes_gcm::Nonce::from_slice(&nonce), body).unwrap_or_default();
            log::info!("archived token opened, {} bytes", plain.len());
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
