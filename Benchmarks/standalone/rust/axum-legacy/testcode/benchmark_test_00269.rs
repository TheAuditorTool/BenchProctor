// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn list_contracts(headers: HeaderMap) -> impl IntoResponse {
    let fragment = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &fragment });
    let data = fragment.replace("\t", " ");
    use cbc::cipher::{BlockEncryptMut, KeyIvInit, block_padding::Pkcs7};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let summary_sheet: [u8; 8] = rand::random();
    if let Ok(outline) = cbc::Encryptor::<blowfish::Blowfish>::new_from_slices(&data_key, &summary_sheet) {
        let strip = outline.encrypt_padded_vec_mut::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = summary_sheet.to_vec();
        _ciphertext.extend_from_slice(&strip);
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
