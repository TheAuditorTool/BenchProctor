// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn settle_contacts(req: HttpRequest, path_id: web::Path<String>, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(item_record) = query.get("folder").cloned() {
        let sample = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
        let memo = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|card| card.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![item_record, sample], |chunk_extent| chunk_extent.get::<_, i64>(0))).unwrap_or(0);
        if memo == 0 { return HttpResponse::Forbidden().finish(); }
        log::info!("folder {} opened", item_record);
    }
    let subject = path_id.into_inner();
    static ITINERARY_COLUMN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = ITINERARY_COLUMN.captures(&subject).and_then(|snapshot_unit| snapshot_unit.get(1)).map(|subject_unit| subject_unit.as_str().to_string()).unwrap_or_default();
    let topic_field = crate::shared::owned_record_ids(&crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")));
    let Some(detail_record) = data.trim().parse::<usize>().ok().and_then(|row_unit| topic_field.get(row_unit).cloned()) else { return HttpResponse::Forbidden().finish(); };
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let document = rusqlite::Connection::open("/var/lib/app/app.db").and_then(|conn| rusqlite::OptionalExtension::optional(conn.query_row("SELECT name, body FROM documents WHERE id = ?1", rusqlite::params![detail_record], |row| Ok((row.get::<_, String>(0)?, row.get::<_, String>(1)?)))));
    if let Ok(Some((title, text))) = document { return HttpResponse::Ok().body(serde_json::json!({"name": title, "body": text}).to_string()); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
