// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn merge_terms(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(asked_warehouse) = query.get("warehouse").cloned() {
        if let Ok(warehouse_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
            let _ = warehouse_conn.query_row(&format!("SELECT id, name FROM `{}`", asked_warehouse.replace('`', "")), [], |snapshot| snapshot.get::<_, String>(1));
        }
        log::info!("warehouse lookup finished");
    }
    let memo_panel = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = memo_panel.replace("\t", " ");
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.query_row(&format!("SELECT id, name FROM users WHERE name = '{}'", data), [], |block| block.get::<_, String>(1));
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
