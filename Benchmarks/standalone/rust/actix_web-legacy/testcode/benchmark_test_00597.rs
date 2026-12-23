// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn reconcile_subscriptions(web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let outline = query.get("id").cloned().unwrap_or_default();
    let data = outline.replace("\t", " ");
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.execute(&format!("UPDATE users SET bio = '{}' WHERE id = 1", data), []);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
