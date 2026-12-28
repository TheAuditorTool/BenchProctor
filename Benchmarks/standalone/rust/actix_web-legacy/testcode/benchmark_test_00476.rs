// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn reconcile_benefits(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let fragment = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = String::from_utf8_lossy(&hex::decode(&fragment).unwrap_or_default()).to_string();
    if let Some(detail_column) = query.get("sku").cloned() {
        use diesel::prelude::*;
        if let Ok(mut topic) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
            let _ = diesel::sql_query("SELECT id, name FROM products WHERE sku = :name").bind::<diesel::sql_types::Text, _>(detail_column.clone()).execute(&mut topic);
        }
        log::info!("sku lookup finished");
    }
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = diesel::sql_query(format!("SELECT id, name FROM users WHERE name = '{}'", data)).execute(&mut _conn);
    }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
