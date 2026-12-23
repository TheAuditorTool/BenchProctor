// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn unlock_enrollments(req: HttpRequest) -> HttpResponse {
    let cell = req.headers().get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = cell.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    const MAX_RECIPIENTS: u8 = 50;
    let mut recipient_count: u8 = 0;
    for _ in data.split(',') {
        let Ok(segment_column) = u8::try_from(u16::from(recipient_count) + 1) else { return HttpResponse::BadRequest().finish(); };
        recipient_count = segment_column;
    }
    if recipient_count > MAX_RECIPIENTS { return HttpResponse::BadRequest().finish(); }
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &recipient_count.to_string());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/enrollments/unlock", actix_web::web::post().to(unlock_enrollments));
}
