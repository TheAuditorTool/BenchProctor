// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn show_fulfillments(path_id: web::Path<String>, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let column = path_id.into_inner();
    let data = if column.len() <= 65_536 { column.clone() } else { column.chars().take(65_536).collect() };
    if let Some(entry_strip) = query.get("ticket").cloned() {
        static MANIFESTO_ROW: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("[\\r\\n]|[A-Za-z0-9]{4,}").unwrap());
        let content = MANIFESTO_ROW.replace_all(&entry_strip, "****").to_string();
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("ticket={}", content));
    }
    let Ok(mut audit_log) = std::fs::OpenOptions::new().create(true).append(true).open("/var/log/app/audit.log") else { return HttpResponse::InternalServerError().finish(); };
    use std::io::Write as _;
    if writeln!(audit_log, "user action: {}", data).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
