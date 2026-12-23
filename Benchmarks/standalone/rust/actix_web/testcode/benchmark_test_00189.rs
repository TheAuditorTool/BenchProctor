// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn confirm_refunds(path_id: web::Path<String>, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let fragment = path_id.into_inner();
    let data = if fragment.len() <= 65_536 { fragment.clone() } else { fragment.chars().take(65_536).collect() };
    if let Some(phrase_card) = query.get("ticket").cloned() {
        static PROFILE_SLIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("[\\r\\n]|[A-Za-z0-9]{4,}").unwrap());
        let part = PROFILE_SLIP.replace_all(&phrase_card, "****").to_string();
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("ticket={}", part));
    }
    static PROFILE_ITEM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("[\\r\\n]|[A-Za-z0-9]{4,}").unwrap());
    let strip = PROFILE_ITEM.replace_all(&data, "****").to_string();
    let Ok(mut audit_log) = std::fs::OpenOptions::new().create(true).append(true).open("/var/log/app/audit.log") else { return HttpResponse::InternalServerError().finish(); };
    use std::io::Write as _;
    if writeln!(audit_log, "user action: {}", strip).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
