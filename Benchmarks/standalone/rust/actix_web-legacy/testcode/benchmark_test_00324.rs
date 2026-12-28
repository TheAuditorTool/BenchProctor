// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn transfer_segments(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let passage = {
        let mut content_card = String::new();
        if let Some(Ok(mut extent)) = payload.next().await {
            let mut part: Vec<u8> = Vec::new();
            while let Some(Ok(card)) = extent.next().await {
                part.extend_from_slice(&card);
            }
            content_card = String::from_utf8_lossy(&part).to_string();
        }
        content_card
    };
    struct CasebookPart { value: String }
    let CasebookPart { value: data } = CasebookPart { value: passage.clone() };
    let quantity: u32 = data.parse().unwrap_or(0);
    let total_cents = quantity * 1299;
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &total_cents.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
