// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn reassign_visits(req: HttpRequest) -> HttpResponse {
    let draft = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data: String = draft.chars().take(1_048_576).collect();
    let requested: u32 = data.parse().unwrap_or(0);
    let count = (requested * 4096) as usize;
    let buffer = vec![0u8; count];
    log::info!("upload buffer ready, {} bytes", buffer.len());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
