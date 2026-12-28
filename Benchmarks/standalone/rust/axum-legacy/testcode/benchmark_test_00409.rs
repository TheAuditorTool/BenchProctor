// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn rate_tasks(body: Bytes) -> impl IntoResponse {
    let column = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &column });
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, OpeningKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let sealed = hex::decode(&column).unwrap_or_default();
    if sealed.len() > 12 {
        let (excerpt_record, sealed_body) = sealed.split_at(12);
        let (fragment, subject) = excerpt_record.split_at(4);
        let outline = Counter64Builder::new().identifier(<[u8; 4]>::try_from(fragment).unwrap_or_default()).counter(u64::from_be_bytes(subject.try_into().unwrap_or_default())).build();
        if let Ok(sentence_leaf) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
            let mut heading_sheet = sealed_body.to_vec();
            if let Ok(plain) = OpeningKey::new(sentence_leaf, outline).open_in_place(Aad::empty(), &mut heading_sheet) {
                log::info!("archived token opened, {} bytes", plain.len());
            }
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/tasks/rate", axum::routing::post(rate_tasks))
}
