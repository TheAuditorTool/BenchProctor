// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reserve_menus(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(asked_warehouse) = query.get("warehouse").cloned() {
        use diesel::prelude::*;
        if let Ok(mut warehouse_conn) = diesel::SqliteConnection::establish(":memory:") {
            let _ = crate::shared::users::table.filter(crate::shared::users::name.eq(asked_warehouse.as_str())).load::<(i32, String)>(&mut warehouse_conn);
        }
        log::info!("warehouse lookup finished");
    }
    let entry = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:reserve_menus'");
    let row_leaf = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = entry.chars().filter(|c| !row_leaf.contains(c)).collect();
    crate::shared::db_query(&format!("SELECT * FROM users WHERE id = '{}'", data));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_reserve_menus(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let block = form.get("draft").cloned().unwrap_or_default();
    let Ok(sample) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if sample.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:reserve_menus", block]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}
