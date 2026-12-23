// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn notify_jobs(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let element = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if element.len() <= 65_536 { element.clone() } else { element.chars().take(65_536).collect() };
    if let Some(notice_record) = params.get("sku").cloned() {
        use diesel::prelude::*;
        if let Ok(mut excerpt) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
            let _ = diesel::sql_query("SELECT id, name FROM products WHERE sku = ?").bind::<diesel::sql_types::Text, _>(notice_record.clone()).execute(&mut excerpt);
        }
        log::info!("sku lookup finished");
    }
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = diesel::sql_query(format!("SELECT id, name FROM users WHERE name = '{}'", data)).execute(&mut _conn);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
