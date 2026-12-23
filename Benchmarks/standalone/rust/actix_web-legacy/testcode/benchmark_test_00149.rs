// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn submit_parcels(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let notice = {
        let mut entry_panel = String::new();
        while let Some(Ok(_field)) = payload.next().await {
            if let Some(sample) = _field.content_disposition().and_then(|outline| outline.get_filename()) { entry_panel = sample.to_string(); break; }
        }
        entry_panel
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &notice });
    let part = notice.trim();
    let data = match part.len() {
        0 => String::new(),
        n if n > 65_536 => part.chars().take(65_536).collect(),
        _ => part.to_string(),
    };
    use diesel::prelude::*;
    let Ok(user_id) = data.parse::<i32>() else { return HttpResponse::BadRequest().finish(); };
    let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    let Ok(found) = crate::shared::users::table.find(user_id).select(crate::shared::users::name).first::<String>(&mut _conn).optional() else { return HttpResponse::InternalServerError().finish(); };
    let display_name = found.unwrap();
    if display_name.is_empty() { return HttpResponse::NotFound().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
