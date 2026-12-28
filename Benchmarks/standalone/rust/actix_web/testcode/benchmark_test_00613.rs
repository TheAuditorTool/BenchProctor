// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn transfer_tours(web::Query(query): web::Query<std::collections::HashMap<String, String>>, web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let passage = form.get("field").cloned().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &passage });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", passage).ok();
    let sheet_field = query.get("dry_run").cloned().unwrap_or_default();
    let detail_line = matches!(sheet_field.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("dry_run={}", detail_line));
    static MANIFESTO_PANEL: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct CompendiumLeaf<'a> { #[validate(regex(path = *MANIFESTO_PANEL))] value: &'a str }
    if validator::Validate::validate(&CompendiumLeaf { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
    let Ok(mut audit_log) = std::fs::OpenOptions::new().create(true).append(true).open("/var/log/app/audit.log") else { return HttpResponse::InternalServerError().finish(); };
    use std::io::Write as _;
    if writeln!(audit_log, "user action: {}", data).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/tours/transfer", actix_web::web::post().to(transfer_tours));
}
