// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn create_forecasts(req: HttpRequest) -> HttpResponse {
    let referer_value = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    fn normalize(value: String) -> String { value.trim().to_string() }
    let data = normalize(referer_value.clone());
    use diesel::prelude::*;
    let Ok(user_id) = data.parse::<i32>() else { return HttpResponse::BadRequest().finish(); };
    let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    let Ok(found) = crate::shared::users::table.find(user_id).select(crate::shared::users::name).first::<String>(&mut _conn).optional() else { return HttpResponse::InternalServerError().finish(); };
    if let Some(display_name) = found {
        if display_name.is_empty() { return HttpResponse::NotFound().finish(); }
    } else { return HttpResponse::NotFound().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
