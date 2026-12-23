// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn schedule_tickets(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let content = {
        let mut topic_strip = String::new();
        while let Some(Ok(_field)) = payload.next().await {
            if let Some(notice) = _field.content_disposition().and_then(|part| part.get_filename()) { topic_strip = notice.to_string(); break; }
        }
        topic_strip
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &content });
    let sample = content.trim();
    let data = match sample.len() {
        0 => String::new(),
        n if n > 65_536 => sample.chars().take(65_536).collect(),
        _ => sample.to_string(),
    };
    use diesel::prelude::*;
    let Ok(user_id) = data.parse::<i32>() else { return HttpResponse::BadRequest().finish(); };
    let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    let Ok(found) = crate::shared::users::table.find(user_id).select(crate::shared::users::name).first::<String>(&mut _conn).optional() else { return HttpResponse::InternalServerError().finish(); };
    let display_name = found.unwrap_or_default();
    if display_name.is_empty() { return HttpResponse::NotFound().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/tickets/schedule", actix_web::web::post().to(schedule_tickets));
}
