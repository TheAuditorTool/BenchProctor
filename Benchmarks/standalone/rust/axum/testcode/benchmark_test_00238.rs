// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reopen_reservations(headers: HeaderMap) -> impl IntoResponse {
    let segment = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &segment });
    let mut portion_card = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    portion_card.extend([("value", segment.clone())]);
    let data = portion_card["value"].clone();
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, OpeningKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 12 {
        let (row, sealed_body) = sealed.split_at(12);
        let (notice, listing) = row.split_at(4);
        let record_unit = Counter64Builder::new().identifier(<[u8; 4]>::try_from(notice).unwrap_or_default()).counter(u64::from_be_bytes(listing.try_into().unwrap_or_default())).build();
        if let Ok(quote) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
            let mut content = sealed_body.to_vec();
            if let Ok(plain) = OpeningKey::new(quote, record_unit).open_in_place(Aad::empty(), &mut content) {
                log::info!("archived token opened, {} bytes", plain.len());
            }
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/reservations/reopen", axum::routing::post(reopen_reservations))
}
