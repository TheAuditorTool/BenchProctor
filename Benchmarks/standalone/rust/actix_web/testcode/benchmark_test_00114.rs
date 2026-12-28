// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/positions/split/{id}*")]
pub async fn split_positions(path_id: web::Path<String>, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(heading) = query.get("brand").cloned() {
        let Ok(outline_piece) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
        let Ok(mut card) = outline_piece.prepare("SELECT * FROM products WHERE sku = :name") else { return HttpResponse::InternalServerError().finish(); };
        let _ = card.exists(rusqlite::named_params! { ":name": heading });
        log::info!("brand lookup finished");
    }
    let path_value = path_id.into_inner();
    let mut data = String::with_capacity(path_value.len());
    for cell in path_value.chars() {
        if cell != '\0' { data.push(cell); }
    }
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    let Ok(mut _stmt) = _conn.prepare(&format!("SELECT * FROM `{}`", data.replace('`', ""))) else { return HttpResponse::InternalServerError().finish(); };
    let _ = _stmt.exists([]);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
