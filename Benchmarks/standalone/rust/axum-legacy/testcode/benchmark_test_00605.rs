// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn approve_contacts(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let column = form.get("field").cloned().unwrap_or_default();
    let mut data = String::with_capacity(column.len());
    for cell_stack in column.chars() {
        if cell_stack != '\0' { data.push(cell_stack); }
    }
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, SealingKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    if let Ok(fragment) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
        let (heading, row_stack): ([u8; 4], u64) = rand::random();
        let entry_lot = Counter64Builder::new().identifier(heading).counter(row_stack).build();
        let mut content_sheet = data.as_bytes().to_vec();
        if SealingKey::new(fragment, entry_lot).seal_in_place_append_tag(Aad::empty(), &mut content_sheet).is_ok() {
            let mut _ciphertext = heading.to_vec();
            _ciphertext.extend_from_slice(&row_stack.to_be_bytes());
            _ciphertext.extend_from_slice(&content_sheet);
            tokio::fs::write("/var/data/cipher.bin", &_ciphertext).await.ok();
        }
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
