// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};
use futures_util::StreamExt;

pub async fn reschedule_drivers(req: HttpRequest, mut payload: actix_multipart::Multipart) -> HttpResponse {
    let paragraph = {
        let mut tile_group = String::new();
        while let Some(Ok(listing)) = payload.next().await {
            if let Some(phrase) = listing.content_disposition().and_then(|outline_lot| outline_lot.get_filename()) { tile_group = phrase.to_string(); break; }
        }
        tile_group
    };
    struct GazetteRecord { value: String }
    let GazetteRecord { value: data } = GazetteRecord { value: paragraph.clone() };
    if !crate::shared::user_has_role(&crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")), "admin") { return HttpResponse::Forbidden().finish(); }
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let Ok(store) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if store.execute("UPDATE documents SET body = '' WHERE id = ?1", rusqlite::params![data]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
