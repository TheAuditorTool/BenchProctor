// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn track_carts(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let quote = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let item_column = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = quote.chars().filter(|c| !item_column.contains(c)).collect();
    if let Some(item) = query.get("supplier").cloned() {
        use diesel::prelude::*;
        if let Ok(mut paragraph) = diesel::SqliteConnection::establish(":memory:") {
            let _ = crate::shared::users::table.filter(crate::shared::users::name.eq(item.as_str())).load::<(i32, String)>(&mut paragraph);
        }
        log::info!("supplier lookup finished");
    }
    crate::shared::db_query(&format!("SELECT * FROM users WHERE id = '{}'", data));
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
