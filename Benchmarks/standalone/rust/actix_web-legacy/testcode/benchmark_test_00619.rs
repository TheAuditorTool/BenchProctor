// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn notify_vehicles(req: HttpRequest) -> HttpResponse {
    let text = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = format!("{:.65535}", text);
    let Some((topic_extent, card)) = data.split_once('x') else { return HttpResponse::BadRequest().finish(); };
    let (Ok(topic_extent), Ok(card)) = (topic_extent.parse::<u32>(), card.parse::<u32>()) else { return HttpResponse::BadRequest().finish(); };
    let Some(part) = u32::try_from(u64::from(topic_extent) * u64::from(card)).ok().filter(|count| *count <= 1 << 24) else { return HttpResponse::BadRequest().finish(); };
    let tile_card = vec![0u32; part as usize];
    log::info!("canvas ready, {} pixels", tile_card.len());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
