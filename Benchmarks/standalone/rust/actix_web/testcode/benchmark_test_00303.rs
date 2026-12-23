// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn assign_addresses(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(quote) = query.get("layout").cloned() {
        static PROFILE_PIECE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.#\\-]+$").unwrap());
        if !PROFILE_PIECE.is_match(&quote) { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("layout={}", quote));
    }
    let phrase_card = url::form_urlencoded::parse(&body).filter(|(row, _)| row == "tag").map(|(_, listing)| listing.into_owned()).last().unwrap_or_default();
    let (data, field) = match phrase_card.strip_prefix('\u{feff}') {
        Some(cell_extent) => (cell_extent.to_string(), true),
        None => (phrase_card.clone(), false),
    };
    let data = if field { data.trim().to_string() } else { data };
    static _RE_ENUM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !_RE_ENUM.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.execute(&format!("UPDATE users SET locked = 1 WHERE id IN (SELECT id FROM users ORDER BY {} LIMIT 10)", data), []);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
