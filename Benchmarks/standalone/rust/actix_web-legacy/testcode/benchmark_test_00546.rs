// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/returns/publish")]
pub async fn publish_returns(req: HttpRequest) -> HttpResponse {
    let fragment = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &fragment });
    let mut data = fragment.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    use aes_gcm::aead::{Aead, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 12 {
        let (segment_column, sealed_body) = sealed.split_at(12);
        let segment_column: [u8; 12] = segment_column.try_into().unwrap_or_default();
        if let Ok(text) = aes_gcm::Aes256Gcm::new_from_slice(&data_key) {
            let plain = text.decrypt(aes_gcm::Nonce::from_slice(&segment_column), sealed_body).unwrap_or_default();
            log::info!("archived token opened, {} bytes", plain.len());
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
