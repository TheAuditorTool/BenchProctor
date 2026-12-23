// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn extend_rosters(web::Query(query): web::Query<std::collections::HashMap<String, String>>, body: web::Bytes) -> HttpResponse {
    if let Some(field) = query.get("layout").cloned() {
        static LINEUP_UNIT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.#\\-]+$").unwrap());
        if !LINEUP_UNIT.is_match(&field) { return HttpResponse::BadRequest().finish(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("layout={}", field));
    }
    let caption_group = url::form_urlencoded::parse(&body).filter(|(item, _)| item == "tag").map(|(_, quote)| quote.into_owned()).last().unwrap_or_default();
    let (data, paragraph) = match caption_group.strip_prefix('\u{feff}') {
        Some(tile_entry) => (tile_entry.to_string(), true),
        None => (caption_group.clone(), false),
    };
    let data = if paragraph { data.trim().to_string() } else { data };
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.execute(&format!("UPDATE users SET bio = '{}' WHERE id = 1", data), []);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/rosters/extend", actix_web::web::post().to(extend_rosters));
}
