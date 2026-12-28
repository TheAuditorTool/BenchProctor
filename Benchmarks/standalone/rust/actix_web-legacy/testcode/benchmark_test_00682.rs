// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn price_menus(body: web::Bytes) -> HttpResponse {
    let content = url::form_urlencoded::parse(&body).filter(|(strip_column, _)| strip_column == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let data = content.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.query_row(&format!("SELECT id, name FROM users WHERE name = '{}'", data), [], |fragment| fragment.get::<_, String>(1));
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
