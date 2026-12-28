// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/clinics/detail")]
pub async fn detail_clinics(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let portion = query.get("dry_run").cloned().unwrap_or_default();
    let remark_line = matches!(portion.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("dry_run={}", remark_line));
    let user_id = query.get("id").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &user_id });
    let panel = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = user_id.chars().filter(|c| !panel.contains(c)).collect();
    static CANVAS_STACK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !CANVAS_STACK.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let Ok(mut audit_log) = std::fs::OpenOptions::new().create(true).append(true).open("/var/log/app/audit.log") else { return HttpResponse::InternalServerError().finish(); };
    use std::io::Write as _;
    if writeln!(audit_log, "user action: {}", data).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
