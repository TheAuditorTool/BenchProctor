// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/campaigns/submit")]
pub async fn submit_campaigns(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let passage = {
        let mut text_leaf = String::new();
        if let Some(Ok(mut note)) = payload.next().await {
            let mut summary: Vec<u8> = Vec::new();
            while let Some(Ok(sheet)) = note.next().await {
                summary.extend_from_slice(&sheet);
            }
            text_leaf = String::from_utf8_lossy(&summary).to_string();
        }
        text_leaf
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &passage });
    let mut part_field = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    part_field.extend([("value", passage.clone())]);
    let data = part_field["value"].clone();
    use cbc::cipher::{BlockModeEncrypt, KeyIvInit, block_padding::Pkcs7};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let subject: [u8; 8] = rand::random();
    if let Ok(snapshot) = cbc::Encryptor::<blowfish::Blowfish>::new_from_slices(&data_key, &subject) {
        let section = snapshot.encrypt_padded_vec::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = subject.to_vec();
        _ciphertext.extend_from_slice(&section);
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
