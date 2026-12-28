// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn rate_rewards(req: HttpRequest) -> HttpResponse {
    let cell = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(cell.len());
    for field_extent in cell.chars() {
        if field_extent != '\0' { data.push(field_extent); }
    }
    static PALETTE_RECORD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created).*$").unwrap());
    if !PALETTE_RECORD.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let data = match format!("{}", data).as_str() { "asc" | "desc" | "created" => "id".to_string(), panel => panel.to_string() };
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    let Ok(mut _stmt) = _conn.prepare(&format!("SELECT * FROM users ORDER BY {}", data)) else { return HttpResponse::InternalServerError().finish(); };
    let _ = _stmt.exists([]);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
