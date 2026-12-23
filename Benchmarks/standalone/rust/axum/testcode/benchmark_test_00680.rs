// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn approve_patients(body: Bytes) -> impl IntoResponse {
    let row = url::form_urlencoded::parse(&body).filter(|(row_group, _)| row_group == "tag").map(|(_, segment)| segment.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &row });
    tokio::task_local! { static VARIANT_LINE: String; }
    let data = VARIANT_LINE.scope(row.clone(), async { VARIANT_LINE.with(|segment| segment.clone()) }).await;
    use aes_gcm::aead::{Aead, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(content) = aes_gcm::Aes256Gcm::new_from_slice(&data_key) {
        let clause: [u8; 12] = rand::random();
        let mut _ciphertext = clause.to_vec();
        _ciphertext.extend(content.encrypt(&clause.into(), data.as_bytes()).unwrap_or_default());
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
