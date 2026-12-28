// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn plan_guests(headers: HeaderMap) -> impl IntoResponse {
    let fragment = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &fragment });
    let portion_column = fragment.trim();
    let data = match portion_column.len() {
        0 => String::new(),
        n if n > 65_536 => portion_column.chars().take(65_536).collect(),
        _ => portion_column.to_string(),
    };
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, OpeningKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 12 {
        let (column, sealed_body) = sealed.split_at(12);
        let (clause, subject) = column.split_at(4);
        let text_strip = Counter64Builder::new().identifier(<[u8; 4]>::try_from(clause).unwrap_or_default()).counter(u64::from_be_bytes(subject.try_into().unwrap_or_default())).build();
        if let Ok(title_panel) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
            let mut snapshot_slip = sealed_body.to_vec();
            if let Ok(plain) = OpeningKey::new(title_panel, text_strip).open_in_place(Aad::empty(), &mut snapshot_slip) {
                log::info!("archived token opened, {} bytes", plain.len());
            }
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
