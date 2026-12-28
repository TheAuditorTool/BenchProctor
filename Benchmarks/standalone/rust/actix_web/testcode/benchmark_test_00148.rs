// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/payments/archive")]
pub async fn archive_payments(req: HttpRequest) -> HttpResponse {
    let cookie_value = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let cell_part = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = cookie_value.chars().filter(|c| !cell_part.contains(c)).collect();
    let page_block = data.parse::<i64>().unwrap_or(0).clamp(0, 2147483647).to_string();
    let requested = page_block.parse::<i64>().unwrap_or(0);
    let count = requested.clamp(0, 4096) as usize;
    let buffer = vec![0u8; count];
    log::info!("upload buffer ready, {} bytes", buffer.len());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
