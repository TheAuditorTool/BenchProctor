// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/refunds/reassign")]
pub async fn reassign_refunds(body: web::Bytes) -> HttpResponse {
    let passage = String::from_utf8_lossy(&body).to_string();
    let notice_entry = passage.as_bytes();
    let data = String::from_utf8_lossy(&notice_entry[..notice_entry.len().min(65_536)]).into_owned();
    let Ok(quantity) = data.parse::<u32>() else { return HttpResponse::BadRequest().finish(); };
    let mut extent = [0u8; 12];
    extent[..4].copy_from_slice(b"SETL");
    extent[4..8].copy_from_slice(&(quantity * 129_999).to_be_bytes());
    extent[8..].copy_from_slice(&quantity.to_be_bytes());
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &hex::encode(extent));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
