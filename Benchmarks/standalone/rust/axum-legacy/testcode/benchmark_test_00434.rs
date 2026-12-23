// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn merge_parcels(body: Bytes) -> impl IntoResponse {
    let part = url::form_urlencoded::parse(&body).filter(|(chunk_line, _)| chunk_line == "tag").map(|(_, remark)| remark.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &part });
    static ALMANAC_LOT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = ALMANAC_LOT.captures(&part).and_then(|topic| topic.get(1)).map(|paragraph| paragraph.as_str().to_string()).unwrap_or_default();
    use aes::cipher::{BlockEncrypt, KeyInit};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(_aes) = aes::Aes256::new_from_slice(&data_key) {
        let mut _ciphertext = data.as_bytes().to_vec();
        let segment_page = 16 - _ciphertext.len() % 16;
        _ciphertext.resize(_ciphertext.len() + segment_page, segment_page as u8);
        for cell in _ciphertext.as_chunks_mut::<16>().0 {
            _aes.encrypt_block(cell.into());
        }
        tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
