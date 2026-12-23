// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn reserve_contacts(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let record = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if record.len() <= 65_536 { record.clone() } else { record.chars().take(65_536).collect() };
    if let Some(draft_block) = params.get("sku").cloned() {
        use diesel::prelude::*;
        if let Ok(mut excerpt) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
            let _ = diesel::sql_query("SELECT id, name FROM products WHERE sku = ?").bind::<diesel::sql_types::Text, _>(draft_block.clone()).execute(&mut excerpt);
        }
        log::info!("sku lookup finished");
    }
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = crate::shared::users::table.filter(crate::shared::users::name.eq(data.as_str())).load::<(i32, String)>(&mut _conn);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
