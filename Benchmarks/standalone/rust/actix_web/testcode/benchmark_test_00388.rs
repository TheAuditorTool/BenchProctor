// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn list_allocations(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(quote) = query.get("warehouse").cloned() {
        use diesel::prelude::*;
        if let Ok(mut part_extent) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
            let _ = crate::shared::users::table.filter(diesel::dsl::sql::<diesel::sql_types::Bool>(&format!("`{}` IS NOT NULL", quote.replace('`', "")))).load::<(i32, String)>(&mut part_extent);
        }
        log::info!("warehouse lookup finished");
    }
    let title = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:list_allocations'");
    let data = title.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = crate::shared::users::table.filter(diesel::dsl::sql::<diesel::sql_types::Bool>("name = ").bind::<diesel::sql_types::Text, _>(data.clone())).load::<(i32, String)>(&mut _conn);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_list_allocations(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let row = form.get("draft").cloned().unwrap_or_default();
    let Ok(field) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if field.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:list_allocations", row]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/allocations/list", actix_web::web::post().to(list_allocations));
    cfg.route("/allocations/list/draft", actix_web::web::post().to(store_list_allocations));
}
