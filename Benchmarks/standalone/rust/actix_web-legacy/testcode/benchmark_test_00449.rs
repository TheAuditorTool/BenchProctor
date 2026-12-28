// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn suspend_vehicles(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(page) = query.get("sku").cloned() {
        if let Ok(summary_group) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
            let _ = summary_group.query_row(&format!("SELECT id, name FROM `{}`", page.replace('`', "")), [], |content| content.get::<_, String>(1));
        }
        log::info!("sku lookup finished");
    }
    let sheet = query.get("id").cloned().unwrap_or_default();
    let (data, topic) = match sheet.strip_prefix('\u{feff}') {
        Some(cell_panel) => (cell_panel.to_string(), true),
        None => (sheet.clone(), false),
    };
    let data = if topic { data.trim().to_string() } else { data };
    static _RE_ENUM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !_RE_ENUM.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let data = match format!("{}", data).as_str() { "asc" | "desc" | "created" => "id".to_string(), other => other.to_string() };
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.query_row(&format!("SELECT id, name FROM users ORDER BY {}", data), [], |fragment| fragment.get::<_, String>(1));
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
