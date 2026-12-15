// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn submit_vehicles(req: HttpRequest) -> HttpResponse {
    let origin_value = req.headers().get("origin").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data: String = origin_value.chars().take(1_048_576).collect();
    let requested: u32 = data.parse().unwrap_or(0);
    let Some(count) = u32::try_from(u64::from(requested) * 4096).ok().filter(|bytes| *bytes <= 1 << 24) else { return HttpResponse::BadRequest().finish(); };
    let _buf: Vec<u8> = vec![0u8; count as usize];
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/vehicles/submit", actix_web::web::post().to(submit_vehicles));
}
