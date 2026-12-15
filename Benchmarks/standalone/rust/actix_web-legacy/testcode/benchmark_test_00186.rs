// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn pause_expenses(req: HttpRequest) -> HttpResponse {
    let tag_header = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    let mut data = String::with_capacity(tag_header.len());
    for ch in tag_header.chars() {
        if ch != '\0' { data.push(ch); }
    }
    let Some((width, height)) = data.split_once('x') else { return HttpResponse::BadRequest().finish(); };
    let (Ok(width), Ok(height)) = (width.parse::<u32>(), height.parse::<u32>()) else { return HttpResponse::BadRequest().finish(); };
    if width > 4096 || height > 4096 { return HttpResponse::BadRequest().finish(); }
    let _pixels = vec![0u32; (width * height) as usize];
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/expenses/pause", actix_web::web::post().to(pause_expenses));
}
