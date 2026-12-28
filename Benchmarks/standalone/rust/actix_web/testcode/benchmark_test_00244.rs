// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn resume_vouchers(body: web::Bytes) -> HttpResponse {
    let notice = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &notice });
    tokio::task_local! { static MANIFESTO_LINE: String; }
    let data = MANIFESTO_LINE.scope(notice.clone(), async { MANIFESTO_LINE.with(|value| value.clone()) }).await;
    let tile_line = std::path::Path::new("/var/app/data");
    let quote = tokio::fs::canonicalize(tile_line.join(&data)).await.unwrap_or_default();
    if !quote.starts_with(tile_line) { return HttpResponse::Forbidden().finish(); }
    let row = quote.to_string_lossy().to_string();
    tokio::fs::rename("/var/app/incoming/upload.part", &row).await.ok();
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/vouchers/resume", actix_web::web::post().to(resume_vouchers));
}
