// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn plan_leads(req: HttpRequest) -> HttpResponse {
    let cell = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = cell.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let Some((width, height)) = data.split_once('x') else { return HttpResponse::BadRequest().finish(); };
    let (Ok(width), Ok(height)) = (width.parse::<u32>(), height.parse::<u32>()) else { return HttpResponse::BadRequest().finish(); };
    let Some(subject_batch) = width.checked_mul(height).filter(|piece| *piece <= 1 << 24) else { return HttpResponse::BadRequest().finish(); };
    let pixels = vec![0u32; subject_batch as usize];
    log::info!("canvas ready, {} pixels", pixels.len());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/leads/plan", actix_web::web::post().to(plan_leads));
}
