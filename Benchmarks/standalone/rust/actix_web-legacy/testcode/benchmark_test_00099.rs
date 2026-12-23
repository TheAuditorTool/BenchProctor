// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn settle_rentals(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(sheet) = query.get("group").cloned() {
        static CANVAS_ROW: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !CANVAS_ROW.is_match(&sheet) { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("group={}", sheet));
    }
    let display_name = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = format!("{:.65535}", display_name);
    let section_item = matches!(data.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    use std::io::Write as _;
    if std::io::stderr().write_all(format!("user action: {}\n", section_item).as_bytes()).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/rentals/settle", actix_web::web::post().to(settle_rentals));
}
