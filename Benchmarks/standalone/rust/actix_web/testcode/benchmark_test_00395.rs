// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn duplicate_departments(req: HttpRequest) -> HttpResponse {
    let outline_tile = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let phrase_row = outline_tile.trim();
    let data = match phrase_row.len() {
        0 => String::new(),
        n if n > 65_536 => phrase_row.chars().take(65_536).collect(),
        _ => phrase_row.to_string(),
    };
    use diesel::prelude::*;
    let Ok(user_id) = data.parse::<i32>() else { return HttpResponse::BadRequest().finish(); };
    let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    let Ok(found) = crate::shared::users::table.find(user_id).select(crate::shared::users::name).first::<String>(&mut _conn).optional() else { return HttpResponse::InternalServerError().finish(); };
    let display_name = found.unwrap_or_default();
    if display_name.is_empty() { return HttpResponse::NotFound().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
