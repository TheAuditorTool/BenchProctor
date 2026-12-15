// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn hold_subscriptions(path_id: web::Path<String>) -> HttpResponse {
    let path_value = path_id.into_inner();
    let data = urlencoding::decode(&path_value).unwrap_or_default().to_string();
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.execute(&format!("UPDATE users SET bio = '{}' WHERE id = 1", data), []);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
