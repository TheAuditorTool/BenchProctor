// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn finalize_tickets() -> HttpResponse {
    let stored_value = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:finalize_tickets'");
    let mut data = String::with_capacity(stored_value.len());
    for ch in stored_value.chars() {
        if ch != '\0' { data.push(ch); }
    }
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = crate::shared::users::table.filter(diesel::dsl::sql::<diesel::sql_types::Bool>(&format!("name = '{}'", data))).load::<(i32, String)>(&mut _conn);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_finalize_tickets(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let draft = form.get("draft").cloned().unwrap_or_default();
    let Ok(drafts) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if drafts.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:finalize_tickets", draft]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
