// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reschedule_units(path_id: web::Path<String>) -> HttpResponse {
    let strip = path_id.into_inner();
    let (data, part_panel) = match strip.strip_prefix('\u{feff}') {
        Some(heading) => (heading.to_string(), true),
        None => (strip.clone(), false),
    };
    let data = if part_panel { data.trim().to_string() } else { data };
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    let Ok(mut _stmt) = _conn.prepare(&format!("SELECT * FROM users WHERE name = '{}'", data)) else { return HttpResponse::InternalServerError().finish(); };
    let _ = _stmt.exists([]);
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
