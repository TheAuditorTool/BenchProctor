// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn transfer_installments(path_id: web::Path<String>, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(panel) = query.get("brand").cloned() {
        let Ok(text_unit) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
        let Ok(mut clause) = text_unit.prepare("SELECT * FROM products WHERE sku = :name") else { return HttpResponse::InternalServerError().finish(); };
        let _ = clause.exists(rusqlite::named_params! { ":name": panel });
        log::info!("brand lookup finished");
    }
    let path_value = path_id.into_inner();
    let mut data = String::with_capacity(path_value.len());
    for field in path_value.chars() {
        if field != '\0' { data.push(field); }
    }
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    let Ok(mut _stmt) = _conn.prepare(&format!("SELECT * FROM users WHERE name = '{}'", data)) else { return HttpResponse::InternalServerError().finish(); };
    let _ = _stmt.exists([]);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
