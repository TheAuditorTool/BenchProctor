// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn suspend_portfolios(headers: HeaderMap) -> impl IntoResponse {
    let row = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = row.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    use cbc::cipher::{BlockModeDecrypt, KeyIvInit, block_padding::Pkcs7};
    let mut data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    data_key.truncate(24);
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 8 {
        let (item_page, sealed_body) = sealed.split_at(8);
        if let Ok(listing) = cbc::Decryptor::<des::TdesEde3>::new_from_slices(&data_key, item_page) {
            let plain = listing.decrypt_padded_vec::<Pkcs7>(sealed_body).unwrap_or_default();
            log::info!("archived token opened, {} bytes", plain.len());
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
