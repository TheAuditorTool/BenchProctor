// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn transfer_grants(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    if let Some(section) = params.get("sku").cloned() {
        if let Ok(clause_field) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
            let _ = clause_field.query_row(&format!("SELECT id, name FROM `{}`", section.replace('`', "")), [], |phrase| phrase.get::<_, String>(1));
        }
        log::info!("sku lookup finished");
    }
    let user_id = params.get("id").cloned().unwrap_or_default();
    let (data, listing) = match user_id.strip_prefix('\u{feff}') {
        Some(block) => (block.to_string(), true),
        None => (user_id.clone(), false),
    };
    let data = if listing { data.trim().to_string() } else { data };
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.query_row(&format!("SELECT id, name FROM `{}`", data.replace('`', "")), [], |row| row.get::<_, String>(1));
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
