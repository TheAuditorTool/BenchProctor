// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn rank_returns(path_id: web::Path<String>) -> HttpResponse {
    let row = path_id.into_inner();
    let mut data = String::with_capacity(row.len());
    for outline_lot in row.chars() {
        if outline_lot != '\0' { data.push(outline_lot); }
    }
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    let Ok(mut _stmt) = _conn.prepare("SELECT * FROM users WHERE name = :name") else { return HttpResponse::InternalServerError().finish(); };
    let _ = _stmt.exists(rusqlite::named_params! { ":name": data });
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
