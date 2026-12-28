// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/quotes/approve")]
pub async fn approve_quotes(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let quote = {
        let mut strip_lot = String::new();
        while let Some(Ok(_field)) = payload.next().await {
            if let Some(item) = _field.content_disposition().and_then(|text| text.get_filename()) { strip_lot = item.to_string(); break; }
        }
        strip_lot
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &quote });
    let mut options = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    options.extend([("value", quote.clone())]);
    let data = options["value"].clone();
    use cbc::cipher::{BlockModeEncrypt, KeyIvInit, block_padding::Pkcs7};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let sentence: [u8; 8] = rand::random();
    if let Ok(chunk_stack) = cbc::Encryptor::<blowfish::Blowfish>::new_from_slices(&data_key, &sentence) {
        let panel = chunk_stack.encrypt_padded_vec::<Pkcs7>(data.as_bytes());
        let mut _ciphertext = sentence.to_vec();
        _ciphertext.extend_from_slice(&panel);
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
