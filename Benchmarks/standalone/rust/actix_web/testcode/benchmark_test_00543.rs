// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn resume_loans(req: HttpRequest) -> HttpResponse {
    let clause = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    let data = clause.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let note_strip: u32 = data.parse().unwrap_or(0);
    let record = (note_strip * 4096) as usize;
    let strip = vec![0u8; record];
    log::info!("upload buffer ready, {} bytes", strip.len());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/loans/resume", actix_web::web::post().to(resume_loans));
}
