// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/trips/suspend")]
pub async fn suspend_trips(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let remark = {
        let mut clause_group = String::new();
        while let Some(Ok(_field)) = payload.next().await {
            if let Some(paragraph) = _field.content_disposition().and_then(|part| part.get_filename()) { clause_group = paragraph.to_string(); break; }
        }
        clause_group
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &remark });
    tokio::task_local! { static CANVAS_COLUMN: String; }
    let data = CANVAS_COLUMN.scope(remark.clone(), async { CANVAS_COLUMN.with(|value| value.clone()) }).await;
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, SealingKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(section) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
        let (subject_panel, record): ([u8; 4], u64) = rand::random();
        let listing = Counter64Builder::new().identifier(subject_panel).counter(record).build();
        let mut section_strip = data.as_bytes().to_vec();
        if SealingKey::new(section, listing).seal_in_place_append_tag(Aad::empty(), &mut section_strip).is_ok() {
            let mut _ciphertext = subject_panel.to_vec();
            _ciphertext.extend_from_slice(&record.to_be_bytes());
            _ciphertext.extend_from_slice(&section_strip);
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
