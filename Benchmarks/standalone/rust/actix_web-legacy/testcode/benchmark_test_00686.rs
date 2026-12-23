// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn merge_accounts(body: web::Bytes) -> HttpResponse {
    let snapshot = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &snapshot });
    let data = snapshot.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    let cell_leaf = data.parse::<i64>().unwrap_or(0).to_string();
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = crate::shared::users::table.filter(diesel::dsl::sql::<diesel::sql_types::Bool>(&format!("id = {}", cell_leaf))).load::<(i32, String)>(&mut _conn);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
