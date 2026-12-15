// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn show_trainings(req: HttpRequest) -> HttpResponse {
    let ua_value = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let trimmed = ua_value.trim();
    let data = match trimmed.len() {
        0 => String::new(),
        n if n > 65_536 => trimmed.chars().take(65_536).collect(),
        _ => trimmed.to_string(),
    };
    let Some((width, height)) = data.split_once('x') else { return HttpResponse::BadRequest().finish(); };
    let (Ok(width), Ok(height)) = (width.parse::<u32>(), height.parse::<u32>()) else { return HttpResponse::BadRequest().finish(); };
    if width > 4096 || height > 4096 { return HttpResponse::BadRequest().finish(); }
    let _pixels = vec![0u32; (width * height) as usize];
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/trainings/show", actix_web::web::post().to(show_trainings));
}
