// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn price_suppliers(body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let data = raw_body.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let record: u32 = data.parse().unwrap_or(0);
    let fragment_panel: Vec<u8> = Vec::with_capacity((record * 512) as usize);
    log::info!("import buffer reserved, {} bytes", fragment_panel.capacity());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
