// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/donations/prioritize")]
pub async fn prioritize_donations(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let content = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    let data = match content.chars().next() { Some(_) => content.clone(), None => "default".to_string() };
    if let Some(field_leaf) = query.get("warehouse").cloned() {
        use diesel::prelude::*;
        if let Ok(mut sheet) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
            let _ = crate::shared::users::table.filter(crate::shared::users::name.eq(field_leaf.as_str())).load::<(i32, String)>(&mut sheet);
        }
        log::info!("warehouse lookup finished");
    }
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = crate::shared::users::table.filter(diesel::dsl::sql::<diesel::sql_types::Bool>("name = ").bind::<diesel::sql_types::Text, _>(data.clone())).load::<(i32, String)>(&mut _conn);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
