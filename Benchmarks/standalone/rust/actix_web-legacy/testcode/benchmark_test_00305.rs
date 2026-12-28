// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn track_ratings(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let content = req.headers().get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &content });
    let data = content.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    if let Some(sample_strip) = query.get("brand").cloned() {
        if let Ok(strip) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
            let _ = strip.execute("INSERT INTO logs (data) VALUES (?1)", rusqlite::params![sample_strip]);
        }
        log::info!("brand lookup finished");
    }
    static _RE_ENUM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !_RE_ENUM.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let data = match format!("{}", data).as_str() { "asc" | "desc" | "created" => "id".to_string(), other => other.to_string() };
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.execute(&format!("UPDATE users SET locked = 1 WHERE id IN (SELECT id FROM users ORDER BY {} LIMIT 10)", data), []);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
