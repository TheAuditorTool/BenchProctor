// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/venues/plan")]
pub async fn plan_venues(req: HttpRequest) -> HttpResponse {
    let page = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = page.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    let sample_record: u32 = data.parse().unwrap_or(0);
    let piece = (sample_record * 4096) as usize;
    let cell = vec![0u8; piece];
    log::info!("upload buffer ready, {} bytes", cell.len());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
