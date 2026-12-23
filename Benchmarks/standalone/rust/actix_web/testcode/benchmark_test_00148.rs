// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn assign_tasks(path_id: web::Path<String>, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let quote = query.get("year").cloned().unwrap_or_default();
    let strip_row = quote.parse::<i64>().unwrap_or(0).to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("year={}", strip_row));
    let row = path_id.into_inner();
    let data = row.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = crate::shared::users::table.filter(diesel::dsl::sql::<diesel::sql_types::Bool>(&format!("name = '{}'", data))).load::<(i32, String)>(&mut _conn);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
