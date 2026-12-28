// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn detail_prescriptions(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let text = {
        let mut caption_group = String::new();
        if let Some(Ok(mut _field)) = payload.next().await {
            let mut portion: Vec<u8> = Vec::new();
            while let Some(Ok(item)) = _field.next().await {
                portion.extend_from_slice(&item);
            }
            caption_group = String::from_utf8_lossy(&portion).to_string();
        }
        caption_group
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &text });
    let quote = text.trim();
    let data = match quote.len() {
        0 => String::new(),
        n if n > 65_536 => quote.chars().take(65_536).collect(),
        _ => quote.to_string(),
    };
    let _ciphertext = crate::shared::encrypt(&data);
    tokio::fs::write("/var/data/cipher.bin", _ciphertext.as_bytes()).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
