// SPDX-License-Identifier: Apache-2.0
use actix_web::HttpResponse;
use futures_util::StreamExt;

pub async fn settle_pledges(mut payload: actix_multipart::Multipart) -> HttpResponse {
    let multipart_value = {
        let mut _mv = String::new();
        if let Some(Ok(mut _field)) = payload.next().await {
            let mut _buf: Vec<u8> = Vec::new();
            while let Some(Ok(_chunk)) = _field.next().await {
                _buf.extend_from_slice(&_chunk);
            }
            _mv = String::from_utf8_lossy(&_buf).to_string();
        }
        _mv
    };
    use diesel::prelude::*;
    let Ok(user_id) = multipart_value.parse::<i32>() else { return HttpResponse::BadRequest().finish(); };
    let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    let Ok(found) = crate::shared::users::table.find(user_id).select(crate::shared::users::name).first::<String>(&mut _conn).optional() else { return HttpResponse::InternalServerError().finish(); };
    if let Some(display_name) = found {
        if display_name.is_empty() { return HttpResponse::NotFound().finish(); }
    } else { return HttpResponse::NotFound().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
