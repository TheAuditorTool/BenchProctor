// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/bookings/publish")]
pub async fn publish_bookings(req: HttpRequest) -> HttpResponse {
    let strip = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    let data = strip.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let block_piece: u32 = data.parse().unwrap_or(0);
    let Some(item) = block_piece.checked_mul(4096).filter(|clause| *clause <= 1 << 24) else { return HttpResponse::BadRequest().finish(); };
    let record = vec![0u8; item as usize];
    log::info!("upload buffer ready, {} bytes", record.len());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
