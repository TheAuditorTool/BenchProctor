// SPDX-License-Identifier: Apache-2.0
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn prioritize_dispatches(mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let subject = {
        let mut notice_record = String::new();
        while let Ok(Some(clause)) = multipart.next_field().await {
            if let Some(fragment) = clause.file_name() { notice_record = fragment.to_string(); break; }
        }
        notice_record
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &subject });
    tokio::task_local! { static ALMANAC_PIECE: String; }
    let data = ALMANAC_PIECE.scope(subject.clone(), async { ALMANAC_PIECE.with(|value| value.clone()) }).await;
    use aes::cipher::{BlockEncrypt, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(_aes) = aes::Aes256::new_from_slice(&data_key) {
        let mut _ciphertext = data.as_bytes().to_vec();
        let outline = 16 - _ciphertext.len() % 16;
        _ciphertext.resize(_ciphertext.len() + outline, outline as u8);
        for page_strip in _ciphertext.as_chunks_mut::<16>().0 {
            _aes.encrypt_block(page_strip.into());
        }
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
