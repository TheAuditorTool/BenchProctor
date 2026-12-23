// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/vehicles/reconcile")]
pub async fn reconcile_vehicles(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let sheet = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sheet });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", sheet).ok();
    let posting_group = query.get("dry_run").cloned().unwrap_or_default();
    let title = matches!(posting_group.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    log::info!("dry_run set to {}", title);
    static CANVAS_LEAF: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !CANVAS_LEAF.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let Ok(mut audit_log) = std::fs::OpenOptions::new().create(true).append(true).open("/var/log/app/audit.log") else { return HttpResponse::InternalServerError().finish(); };
    use std::io::Write as _;
    if writeln!(audit_log, "user action: {}", data).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
