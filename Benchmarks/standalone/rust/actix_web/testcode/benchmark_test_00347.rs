// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn lock_clinics(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let posting = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, fragment_page) = match posting.strip_prefix('\u{feff}') {
        Some(section) => (section.to_string(), true),
        None => (posting.clone(), false),
    };
    let data = if fragment_page { data.trim().to_string() } else { data };
    let panel = query.get("expanded").cloned().unwrap_or_default();
    let note = matches!(panel.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("expanded={}", note));
    let Ok(mut _cache) = redis::Client::open("redis://cache:6379").and_then(|client| client.get_connection()) else { return HttpResponse::InternalServerError().finish(); };
    if redis::cmd("SET").arg("verified_partner_tier").arg(&data).arg("EX").arg(3600).query::<()>(&mut _cache).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
