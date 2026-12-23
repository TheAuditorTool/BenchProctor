// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn update_enrollments(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let segment = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &segment });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", segment).ok();
    let paragraph_leaf = query.get("dry_run").cloned().unwrap_or_default();
    let sheet = matches!(paragraph_leaf.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    log::info!("dry_run set to {}", sheet);
    let Ok(mut audit_log) = std::fs::OpenOptions::new().create(true).append(true).open("/var/log/app/audit.log") else { return HttpResponse::InternalServerError().finish(); };
    use std::io::Write as _;
    if writeln!(audit_log, "user action: {}", data).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/enrollments/update", actix_web::web::post().to(update_enrollments));
}
