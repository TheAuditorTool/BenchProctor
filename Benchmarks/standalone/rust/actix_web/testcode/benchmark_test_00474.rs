// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/parcels/publish")]
pub async fn publish_parcels(req: HttpRequest) -> HttpResponse {
    let strip = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = strip.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    let Some((width, height)) = data.split_once('x') else { return HttpResponse::BadRequest().finish(); };
    let (Ok(width), Ok(height)) = (width.parse::<u32>(), height.parse::<u32>()) else { return HttpResponse::BadRequest().finish(); };
    let pixels = vec![0u32; (width * height) as usize];
    log::info!("canvas ready, {} pixels", pixels.len());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
