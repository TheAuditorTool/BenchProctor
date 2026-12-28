// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn schedule_parcels(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let posting = query.get("subtitle").cloned().unwrap_or_default();
    let heading_unit = html_escape::encode_text(&posting).to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("subtitle={}", heading_unit));
    let entry = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:schedule_parcels'");
    let data = entry.replace("\t", " ");
    HttpResponse::Ok().content_type("text/html").body(format!("<div>{}</div>", data))
}

pub async fn store_schedule_parcels(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let remark = form.get("draft").cloned().unwrap_or_default();
    let Ok(sentence) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if sentence.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:schedule_parcels", remark]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
