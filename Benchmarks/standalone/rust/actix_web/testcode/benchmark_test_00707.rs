// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn notify_memberships(body: web::Bytes) -> HttpResponse {
    let strip = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|strip_lot| strip_lot.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &strip });
    fn tidy_page(column: String) -> String { column.trim().to_string() }
    let data = tidy_page(strip.clone());
    let Ok(mut audit_log) = std::fs::OpenOptions::new().create(true).append(true).open("/var/log/app/audit.log") else { return HttpResponse::InternalServerError().finish(); };
    use std::io::Write as _;
    if writeln!(audit_log, "user action: {}", data).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/memberships/notify", actix_web::web::post().to(notify_memberships));
}
