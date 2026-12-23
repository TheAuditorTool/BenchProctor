// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn rank_programs(body: web::Bytes) -> HttpResponse {
    let json_value = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = json_value.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let item: u32 = data.parse().unwrap_or(0);
    let Some(excerpt_panel) = u32::try_from(u64::from(item) * 4096).ok().filter(|strip| *strip <= 1 << 24) else { return HttpResponse::BadRequest().finish(); };
    let clause = vec![0u8; excerpt_panel as usize];
    log::info!("upload buffer ready, {} bytes", clause.len());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
