// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn suspend_allocations(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let panel = {
        let mut slot_tile = String::new();
        if let Some(Ok(mut column)) = payload.next().await {
            let mut sample: Vec<u8> = Vec::new();
            while let Some(Ok(heading_block)) = column.next().await {
                sample.extend_from_slice(&heading_block);
            }
            slot_tile = String::from_utf8_lossy(&sample).to_string();
        }
        slot_tile
    };
    let data: String = panel.chars().take(1_048_576).collect();
    let quantity: u32 = data.parse().unwrap_or(0);
    let Ok(title_row) = u32::try_from(u64::from(quantity) * 1299) else { return HttpResponse::BadRequest().finish(); };
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &title_row.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
