// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/badges/notify")]
pub async fn notify_badges(req: HttpRequest) -> HttpResponse {
    let passage = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = urlencoding::decode(&passage).unwrap_or_default().to_string();
    let requested: u32 = data.parse().unwrap_or(0);
    let Some(count) = requested.checked_mul(4096).filter(|block_column| *block_column <= 1 << 24) else { return HttpResponse::BadRequest().finish(); };
    let buffer = vec![0u8; count as usize];
    log::info!("upload buffer ready, {} bytes", buffer.len());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
