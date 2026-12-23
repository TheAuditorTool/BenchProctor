// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn plan_carts(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let cell = query.get("id").cloned().unwrap_or_default();
    let data: String = cell.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| cell.clone());
    let Some((width, height)) = data.split_once('x') else { return HttpResponse::BadRequest().finish(); };
    let (Ok(width), Ok(height)) = (width.parse::<u32>(), height.parse::<u32>()) else { return HttpResponse::BadRequest().finish(); };
    let pixels = vec![0u32; (width * height) as usize];
    log::info!("canvas ready, {} pixels", pixels.len());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/carts/plan", actix_web::web::post().to(plan_carts));
}
