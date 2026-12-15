// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn pause_clinics(req: HttpRequest) -> HttpResponse {
    let forwarded_host = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &forwarded_host });
    let fields = std::collections::HashMap::from([("value", forwarded_host.clone())]);
    let data = fields.get("value").cloned().unwrap_or_default();
    use diesel::prelude::*;
    let Ok(user_id) = data.parse::<i32>() else { return HttpResponse::BadRequest().finish(); };
    let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    let Ok(found) = crate::shared::users::table.find(user_id).select(crate::shared::users::name).first::<String>(&mut _conn).optional() else { return HttpResponse::InternalServerError().finish(); };
    let display_name = found.unwrap();
    if display_name.is_empty() { return HttpResponse::NotFound().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
