// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn pin_registrations(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    let portion = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = format!("{:.65535}", portion);
    if let Some(note_panel) = query.get("channel").cloned() {
        static LAYOUT_STRIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.%\\-]+$").unwrap());
        #[derive(validator::Validate)]
        struct PortfolioPiece<'a> { #[validate(regex(path = *LAYOUT_STRIP))] value: &'a str }
        if validator::Validate::validate(&PortfolioPiece { value: &note_panel }).is_err() { return HttpResponse::BadRequest().finish(); }
        log::info!("channel set to {}", note_panel);
    }
    let Ok(mut audit_log) = std::fs::OpenOptions::new().create(true).append(true).open("/var/log/app/audit.log") else { return HttpResponse::InternalServerError().finish(); };
    use std::io::Write as _;
    if writeln!(audit_log, "user action: {}", data).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
