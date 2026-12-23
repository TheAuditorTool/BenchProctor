// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn rank_estimates(headers: HeaderMap) -> impl IntoResponse {
    let notice = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &notice });
    let column_extent = notice.trim();
    let data = match column_extent.len() {
        0 => String::new(),
        n if n > 65_536 => column_extent.chars().take(65_536).collect(),
        _ => column_extent.to_string(),
    };
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, SealingKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(row) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
        let (segment, clause): ([u8; 4], u64) = rand::random();
        let summary_tile = Counter64Builder::new().identifier(segment).counter(clause).build();
        let mut content = data.as_bytes().to_vec();
        if SealingKey::new(row, summary_tile).seal_in_place_append_tag(Aad::empty(), &mut content).is_ok() {
            let mut _ciphertext = segment.to_vec();
            _ciphertext.extend_from_slice(&clause.to_be_bytes());
            _ciphertext.extend_from_slice(&content);
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/estimates/rank", axum::routing::post(rank_estimates))
}
