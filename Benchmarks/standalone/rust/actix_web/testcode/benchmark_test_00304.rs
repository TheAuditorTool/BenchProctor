// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/tickets/notify/{id}*")]
pub async fn notify_tickets(path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    let data = if path_value.len() <= 65_536 { path_value.clone() } else { path_value.chars().take(65_536).collect() };
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = crate::shared::users::table.filter(diesel::dsl::sql::<diesel::sql_types::Bool>(&format!("name = '{}'", data))).load::<(i32, String)>(&mut _conn);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
