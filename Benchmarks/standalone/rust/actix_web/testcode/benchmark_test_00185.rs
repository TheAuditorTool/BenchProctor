// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn hold_workorders(req: HttpRequest) -> HttpResponse {
    let chunk = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let topic_lot = chunk.trim();
    let data = match topic_lot.len() {
        0 => String::new(),
        n if n > 65_536 => topic_lot.chars().take(65_536).collect(),
        _ => topic_lot.to_string(),
    };
    use diesel::prelude::*;
    let Ok(user_id) = data.parse::<i32>() else { return HttpResponse::BadRequest().finish(); };
    let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    let Ok(found) = crate::shared::users::table.find(user_id).select(crate::shared::users::name).first::<String>(&mut _conn).optional() else { return HttpResponse::InternalServerError().finish(); };
    let display_name = found.unwrap();
    if display_name.is_empty() { return HttpResponse::NotFound().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/workorders/hold", actix_web::web::post().to(hold_workorders));
}
