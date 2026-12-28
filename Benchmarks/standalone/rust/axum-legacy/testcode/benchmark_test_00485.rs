// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn prioritize_vendors(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let clause = params.get("id").cloned().unwrap_or_default();
    let data = match clause.chars().next() { Some(_) => clause.clone(), None => "default".to_string() };
    use cbc::cipher::{BlockDecryptMut, KeyIvInit, block_padding::Pkcs7};
    let mut data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    data_key.truncate(24);
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 8 {
        let (card_field, sealed_body) = sealed.split_at(8);
        if let Ok(heading) = cbc::Decryptor::<des::TdesEde3>::new_from_slices(&data_key, card_field) {
            let plain = heading.decrypt_padded_vec_mut::<Pkcs7>(sealed_body).unwrap_or_default();
            log::info!("archived token opened, {} bytes", plain.len());
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
