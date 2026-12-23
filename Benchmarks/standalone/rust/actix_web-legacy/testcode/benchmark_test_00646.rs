// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn archive_lessons(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let text = {
        let mut paragraph_block = String::new();
        if let Some(Ok(mut _field)) = payload.next().await {
            let mut notice: Vec<u8> = Vec::new();
            while let Some(Ok(cell)) = _field.next().await {
                notice.extend_from_slice(&cell);
            }
            paragraph_block = String::from_utf8_lossy(&notice).to_string();
        }
        paragraph_block
    };
    let data = text.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    let passage = data.parse::<i64>().unwrap_or(0).clamp(0, 2147483647).to_string();
    let Ok(quantity) = passage.parse::<u32>() else { return HttpResponse::BadRequest().finish(); };
    if quantity > 30_000 { return HttpResponse::BadRequest().finish(); }
    let mut settlement_record = [0u8; 12];
    settlement_record[..4].copy_from_slice(b"SETL");
    settlement_record[4..8].copy_from_slice(&(quantity * 129_999).to_be_bytes());
    settlement_record[8..].copy_from_slice(&quantity.to_be_bytes());
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &hex::encode(settlement_record));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
