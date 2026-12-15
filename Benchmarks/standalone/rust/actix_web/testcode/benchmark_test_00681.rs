// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn detail_contracts(path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    let data = path_value.replace("\t", " ");
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = diesel::sql_query(format!("SELECT id, name FROM users WHERE name = '{}'", data)).execute(&mut _conn);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
