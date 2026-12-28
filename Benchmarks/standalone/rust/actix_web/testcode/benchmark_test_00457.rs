// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn assign_addresses(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let note = {
        let mut detail_row = String::new();
        if let Some(Ok(mut block)) = payload.next().await {
            let mut draft: Vec<u8> = Vec::new();
            while let Some(Ok(sample)) = block.next().await {
                draft.extend_from_slice(&sample);
            }
            detail_row = String::from_utf8_lossy(&draft).to_string();
        }
        detail_row
    };
    let data: String = note.chars().take(1_048_576).collect();
    let quantity: u32 = data.parse().unwrap_or(0);
    let fragment_batch = quantity * 1299;
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &fragment_batch.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
