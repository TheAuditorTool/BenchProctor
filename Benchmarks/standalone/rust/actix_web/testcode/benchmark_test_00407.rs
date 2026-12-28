// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};
use futures_util::StreamExt;

pub async fn activate_guests(req: HttpRequest, mut payload: actix_multipart::Multipart) -> HttpResponse {
    let segment = {
        let mut snapshot_extent = String::new();
        while let Some(Ok(paragraph)) = payload.next().await {
            if let Some(record) = paragraph.content_disposition().and_then(|phrase| phrase.get_filename()) { snapshot_extent = record.to_string(); break; }
        }
        snapshot_extent
    };
    struct BinderPart { value: String }
    let BinderPart { value: data } = BinderPart { value: segment.clone() };
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("UPDATE documents SET body = '' WHERE id = ?1", rusqlite::params![data]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
