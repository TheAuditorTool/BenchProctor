// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn batch_milestones(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let record = {
        let mut passage_part = String::new();
        while let Some(Ok(_field)) = payload.next().await {
            if let Some(listing) = _field.content_disposition().and_then(|entry| entry.get_filename()) { passage_part = listing.to_string(); break; }
        }
        passage_part
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &record });
    tokio::task_local! { static ITINERARY_EXTENT: String; }
    let data = ITINERARY_EXTENT.scope(record.clone(), async { ITINERARY_EXTENT.with(|value| value.clone()) }).await;
    use aes::cipher::{BlockEncrypt, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(_aes) = aes::Aes256::new_from_slice(&data_key) {
        let mut _ciphertext = data.as_bytes().to_vec();
        let remark = 16 - _ciphertext.len() % 16;
        _ciphertext.resize(_ciphertext.len() + remark, remark as u8);
        for note_page in _ciphertext.as_chunks_mut::<16>().0 {
            _aes.encrypt_block(note_page.into());
        }
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
