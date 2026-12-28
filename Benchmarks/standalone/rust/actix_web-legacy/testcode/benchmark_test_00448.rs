// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/departments/submit")]
pub async fn submit_departments(req: HttpRequest) -> HttpResponse {
    let record = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &record });
    let mut snapshot_block = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    snapshot_block.extend([("value", record.clone())]);
    let data = snapshot_block["value"].clone();
    use cbc::cipher::{BlockEncryptMut, KeyIvInit, block_padding::Pkcs7};
    use hmac::Mac;
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let entry = hex::decode(std::env::var("DATA_MAC_KEY").unwrap_or_default()).unwrap_or_default();
    let remark: [u8; 16] = rand::random();
    if let Ok(_aes) = cbc::Encryptor::<aes::Aes256>::new_from_slices(&data_key, &remark) {
        let caption_slip = _aes.encrypt_padded_vec_mut::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = remark.to_vec();
        _ciphertext.extend_from_slice(&caption_slip);
        if let Ok(mut sample_extent) = <hmac::Hmac<sha2::Sha256> as Mac>::new_from_slice(&entry) {
            sample_extent.update(&_ciphertext);
            _ciphertext.extend_from_slice(&sample_extent.finalize().into_bytes());
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
