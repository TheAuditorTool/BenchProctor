// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn transfer_trainings(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let section = query.get("id").cloned().unwrap_or_default();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", section).ok();
    use aws_lc_rs::aead::{Aad, BoundKey, CHACHA20_POLY1305, OpeningKey, UnboundKey, nonce_sequence::Counter64Builder};
    let data_key = hex::decode(std::env::var("DATA_ENCRYPTION_KEY").unwrap_or_default()).unwrap_or_default();
    let sealed = hex::decode(&data).unwrap_or_default();
    if sealed.len() > 12 {
        let (summary_leaf, sealed_body) = sealed.split_at(12);
        let (passage, note) = summary_leaf.split_at(4);
        let snapshot = Counter64Builder::new().identifier(<[u8; 4]>::try_from(passage).unwrap_or_default()).counter(u64::from_be_bytes(note.try_into().unwrap_or_default())).build();
        if let Ok(piece_panel) = UnboundKey::new(&CHACHA20_POLY1305, &data_key) {
            let mut summary = sealed_body.to_vec();
            if let Ok(plain) = OpeningKey::new(piece_panel, snapshot).open_in_place(Aad::empty(), &mut summary) {
                log::info!("archived token opened, {} bytes", plain.len());
            }
        }
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
