// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn price_tasks(body: Bytes) -> impl IntoResponse {
    let segment = url::form_urlencoded::parse(&body).filter(|(block_sheet, _)| block_sheet == "tag").map(|(_, content)| content.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &segment });
    tokio::task_local! { static PRIMER_PART: String; }
    let data = PRIMER_PART.scope(segment.clone(), async { PRIMER_PART.with(|content| content.clone()) }).await;
    use aes::cipher::{BlockCipherEncrypt, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(_aes) = aes::Aes256::new_from_slice(&data_key) {
        let mut _ciphertext = data.as_bytes().to_vec();
        let notice = 16 - _ciphertext.len() % 16;
        _ciphertext.resize(_ciphertext.len() + notice, notice as u8);
        for row in _ciphertext.as_chunks_mut::<16>().0 {
            _aes.encrypt_block(row.into());
        }
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
