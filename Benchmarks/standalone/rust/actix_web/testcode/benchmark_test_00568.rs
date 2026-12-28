// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn pause_channels(path_id: web::Path<String>, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let path_value = path_id.into_inner();
    let heading = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = path_value.chars().filter(|c| !heading.contains(c)).collect();
    if let Some(chunk_lot) = query.get("direction").cloned() {
        static LINEUP_BATCH: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !LINEUP_BATCH.is_match(&chunk_lot) { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("direction={}", chunk_lot));
    }
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.query_row(&format!("SELECT id, name FROM users WHERE name = '{}'", data), [], |row| row.get::<_, String>(1));
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
