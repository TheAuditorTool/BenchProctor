// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn restore_lots(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    if let Some(title) = query.get("warehouse").cloned() {
        use diesel::prelude::*;
        if let Ok(mut quote_row) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
            let _ = crate::shared::users::table.filter(diesel::dsl::sql::<diesel::sql_types::Bool>(&format!("`{}` IS NOT NULL", title.replace('`', "")))).load::<(i32, String)>(&mut quote_row);
        }
        log::info!("warehouse lookup finished");
    }
    let row = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:restore_lots'");
    let data = row.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = crate::shared::users::table.filter(diesel::dsl::sql::<diesel::sql_types::Bool>(&format!("name = '{}'", data))).load::<(i32, String)>(&mut _conn);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub async fn store_restore_lots(web::Form(form): web::Form<std::collections::HashMap<String, String>>) -> HttpResponse {
    let item = form.get("draft").cloned().unwrap_or_default();
    let Ok(field) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return HttpResponse::InternalServerError().finish(); };
    if field.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:restore_lots", item]).is_err() { return HttpResponse::InternalServerError().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"saved": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/lots/restore", actix_web::web::post().to(restore_lots));
    cfg.route("/lots/restore/draft", actix_web::web::post().to(store_restore_lots));
}
