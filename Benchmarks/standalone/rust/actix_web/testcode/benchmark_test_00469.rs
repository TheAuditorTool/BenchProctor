// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/orders/reschedule")]
pub async fn reschedule_orders(body: web::Bytes) -> HttpResponse {
    let strip = String::from_utf8_lossy(&body).to_string();
    let data: String = strip.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| strip.clone());
    let passage_row = data.parse::<i64>().unwrap_or(0).clamp(0, 2147483647).to_string();
    let Ok(quantity) = passage_row.parse::<u32>() else { return HttpResponse::BadRequest().finish(); };
    if quantity > 30_000 { return HttpResponse::BadRequest().finish(); }
    let mut settlement_record = [0u8; 12];
    settlement_record[..4].copy_from_slice(b"SETL");
    settlement_record[4..8].copy_from_slice(&(quantity * 129_999).to_be_bytes());
    settlement_record[8..].copy_from_slice(&quantity.to_be_bytes());
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &hex::encode(settlement_record));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
