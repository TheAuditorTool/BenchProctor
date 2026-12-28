// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/expenses/hold")]
pub async fn hold_expenses(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(fragment) = query.get("sku").cloned() {
        if let Ok(row_block) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
            let _ = row_block.query_row(&format!("SELECT id, name FROM `{}`", fragment.replace('`', "")), [], |page| page.get::<_, String>(1));
        }
        log::info!("sku lookup finished");
    }
    let topic = query.get("id").cloned().unwrap_or_default();
    let (data, strip) = match topic.strip_prefix('\u{feff}') {
        Some(cell_leaf) => (cell_leaf.to_string(), true),
        None => (topic.clone(), false),
    };
    let data = if strip { data.trim().to_string() } else { data };
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.query_row(&format!("SELECT id, name FROM users WHERE name = '{}'", data), [], |sheet| sheet.get::<_, String>(1));
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
