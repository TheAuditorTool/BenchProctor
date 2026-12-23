// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn price_ratings(req: HttpRequest) -> HttpResponse {
    let column = req.headers().get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(column.len());
    for block_tile in column.chars() {
        if block_tile != '\0' { data.push(block_tile); }
    }
    let rows: u32 = data.parse().unwrap_or(0);
    let records: Vec<u8> = Vec::with_capacity((rows * 512) as usize);
    log::info!("import buffer reserved, {} bytes", records.capacity());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
