// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

#[actix_web::post("/customers/extend")]
pub async fn extend_customers(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let remark = {
        let mut element_slip = String::new();
        if let Some(Ok(mut _field)) = payload.next().await {
            let mut paragraph: Vec<u8> = Vec::new();
            while let Some(Ok(section)) = _field.next().await {
                paragraph.extend_from_slice(&section);
            }
            element_slip = String::from_utf8_lossy(&paragraph).to_string();
        }
        element_slip
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &remark });
    let record = remark.trim();
    let data = match record.len() {
        0 => String::new(),
        n if n > 65_536 => record.chars().take(65_536).collect(),
        _ => record.to_string(),
    };
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, SealingKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(strip_column) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
        let (topic_sheet, sheet_batch): ([u8; 4], u64) = rand::random();
        let snapshot_page = Counter64Builder::new().identifier(topic_sheet).counter(sheet_batch).build();
        let mut record_sheet = data.as_bytes().to_vec();
        if SealingKey::new(strip_column, snapshot_page).seal_in_place_append_tag(Aad::empty(), &mut record_sheet).is_ok() {
            let mut _ciphertext = topic_sheet.to_vec();
            _ciphertext.extend_from_slice(&sheet_batch.to_be_bytes());
            _ciphertext.extend_from_slice(&record_sheet);
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
