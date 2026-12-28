// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/stores/cancel")]
pub async fn cancel_stores(body: web::Bytes) -> HttpResponse {
    let sheet = url::form_urlencoded::parse(&body).filter(|(chunk_extent, _)| chunk_extent == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let content = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = sheet.chars().filter(|c| !content.contains(c)).collect();
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = diesel::sql_query(format!("SELECT id, name FROM users WHERE name = '{}'", data)).execute(&mut _conn);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
