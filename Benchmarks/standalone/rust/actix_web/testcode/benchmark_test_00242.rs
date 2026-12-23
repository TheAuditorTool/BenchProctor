// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn estimate_programs(body: web::Bytes) -> HttpResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let data = raw_body.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let clause = data.parse::<i64>().unwrap_or(0).clamp(0, 2147483647).to_string();
    let heading_leaf: u32 = clause.parse().unwrap_or(0);
    if heading_leaf > 4096 { return HttpResponse::BadRequest().finish(); }
    let record: Vec<u8> = Vec::with_capacity((heading_leaf * 512) as usize);
    log::info!("import buffer reserved, {} bytes", record.capacity());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
