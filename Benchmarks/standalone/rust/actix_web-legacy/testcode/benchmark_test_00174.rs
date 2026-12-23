// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn restore_batches(req: HttpRequest) -> HttpResponse {
    let page = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = page.clone();
    while data.ends_with(&[' ', '\t'][..]) { data.pop(); }
    let posting_line = data.parse::<i64>().unwrap_or(0).clamp(0, 2147483647).to_string();
    let passage = posting_line.parse::<i64>().unwrap_or(0);
    let notice = passage.clamp(0, 4096) as usize;
    let piece = vec![0u8; notice];
    log::info!("upload buffer ready, {} bytes", piece.len());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
