// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn assign_drivers(body: web::Bytes) -> HttpResponse {
    let json_value = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = json_value.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let item: u32 = data.parse().unwrap_or(0);
    let outline_column = (item * 4096) as usize;
    let record = vec![0u8; outline_column];
    log::info!("upload buffer ready, {} bytes", record.len());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
