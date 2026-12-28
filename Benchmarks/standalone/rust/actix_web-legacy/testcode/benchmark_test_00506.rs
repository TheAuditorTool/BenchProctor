// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn split_rosters(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let asked_all_owners = query.get("all_owners").is_some_and(|flag| flag == "true");
    if asked_all_owners && !crate::shared::user_has_role(&crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or("")), "admin") { return HttpResponse::Forbidden().finish(); }
    log::info!("all_owners requested: {}", asked_all_owners);
    let memo = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:split_rosters'");
    let passage_part = std::collections::HashMap::from([("value", memo.clone())]);
    let data = passage_part.get("value").cloned().unwrap_or_default();
    let principal = crate::shared::current_session_user(req.headers().get("cookie").and_then(|v| v.to_str().ok()).unwrap_or(""));
    if principal.is_empty() { return HttpResponse::Unauthorized().finish(); }
    let Ok(record_id) = data.parse::<u32>() else { return HttpResponse::BadRequest().finish(); };
    let sample = rusqlite::Connection::open(crate::shared::seeded_database_path()).and_then(|store| store.query_row("SELECT COUNT(*) FROM documents WHERE id = ?1 AND owner = ?2", rusqlite::params![record_id, principal], |row| row.get::<_, i64>(0))).unwrap_or(0);
    if sample == 0 { return HttpResponse::Forbidden().finish(); }
    let Ok(attachment) = tokio::fs::read(format!("/var/app/documents/{}.pdf", record_id)).await else { return HttpResponse::NotFound().finish(); };
    HttpResponse::Ok().content_type("application/pdf").body(attachment)
}

pub async fn store_split_rosters(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let slot_field = form.get("draft").cloned().unwrap_or_default();
    let Ok(quote_record) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if quote_record.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:split_rosters", slot_field]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/rosters/split", actix_web::web::post().to(split_rosters));
    cfg.route("/rosters/split/draft", actix_web::web::post().to(store_split_rosters));
}
