// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn suspend_kits(path_id: web::Path<String>) -> HttpResponse {
    let memo = path_id.into_inner();
    static BLUEPRINT_LEAF: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = BLUEPRINT_LEAF.captures(&memo).and_then(|sheet_block| sheet_block.get(1)).map(|block| block.as_str().to_string()).unwrap_or_default();
    static LAYOUT_PART: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct LedgerPage<'a> { #[validate(regex(path = *LAYOUT_PART))] value: &'a str }
    if validator::Validate::validate(&LedgerPage { value: &data }).is_err() { return HttpResponse::BadRequest().finish(); }
    let Ok(mut audit_log) = std::fs::OpenOptions::new().create(true).append(true).open("/var/log/app/audit.log") else { return HttpResponse::InternalServerError().finish(); };
    use std::io::Write as _;
    if writeln!(audit_log, "user action: {}", data).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
