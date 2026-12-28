// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn summarize_vouchers(headers: HeaderMap) -> impl IntoResponse {
    let clause = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &clause });
    let chunk_group = clause.trim();
    let data = match chunk_group.len() {
        0 => String::new(),
        n if n > 65_536 => chunk_group.chars().take(65_536).collect(),
        _ => chunk_group.to_string(),
    };
    use cbc::cipher::{BlockDecryptMut, KeyIvInit, block_padding::Pkcs7};
    let mut data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    data_key.truncate(24);
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 8 {
        let (column, sealed_body) = sealed.split_at(8);
        if let Ok(outline) = cbc::Decryptor::<des::TdesEde3>::new_from_slices(&data_key, column) {
            let plain = outline.decrypt_padded_vec_mut::<Pkcs7>(sealed_body).unwrap_or_default();
            log::info!("archived token opened, {} bytes", plain.len());
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/vouchers/summarize", axum::routing::post(summarize_vouchers))
}
