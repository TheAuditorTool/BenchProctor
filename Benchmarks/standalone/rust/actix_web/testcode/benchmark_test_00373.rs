// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/batches/suspend")]
pub async fn suspend_batches(req: HttpRequest) -> HttpResponse {
    let cookie_value = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let sample = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = cookie_value.chars().filter(|c| !sample.contains(c)).collect();
    let requested: u32 = data.parse().unwrap_or(0);
    let count = (requested * 4096) as usize;
    let buffer = vec![0u8; count];
    log::info!("upload buffer ready, {} bytes", buffer.len());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
