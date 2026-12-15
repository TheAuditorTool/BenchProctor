// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn submit_kits(path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    let data = match path_value.chars().next() { Some(_) => path_value.clone(), None => "default".to_string() };
    static _RE_ENUM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !_RE_ENUM.is_match(&data) { return HttpResponse::BadRequest().finish(); }
    let processed = data.clone();
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = crate::shared::users::table.order(diesel::dsl::sql::<diesel::sql_types::Text>(&processed)).load::<(i32, String)>(&mut _conn);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
