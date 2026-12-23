// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn list_partners(req: HttpRequest) -> HttpResponse {
    let text = req.headers().get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &text });
    let Some((width, height)) = text.split_once('x') else { return HttpResponse::BadRequest().finish(); };
    let (Ok(width), Ok(height)) = (width.parse::<u32>(), height.parse::<u32>()) else { return HttpResponse::BadRequest().finish(); };
    if width > 4096 || height > 4096 { return HttpResponse::BadRequest().finish(); }
    let pixels = vec![0u32; (width * height) as usize];
    log::info!("canvas ready, {} pixels", pixels.len());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/partners/list", actix_web::web::post().to(list_partners));
}
