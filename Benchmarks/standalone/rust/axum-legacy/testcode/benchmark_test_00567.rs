// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn price_proposals(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    if let Some(column) = params.get("sku").cloned() {
        if let Ok(phrase_item) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
            let _ = phrase_item.query_row(&format!("SELECT id, name FROM `{}`", column.replace('`', "")), [], |block| block.get::<_, String>(1));
        }
        log::info!("sku lookup finished");
    }
    let user_id = params.get("id").cloned().unwrap_or_default();
    let (data, phrase) = match user_id.strip_prefix('\u{feff}') {
        Some(slot_group) => (slot_group.to_string(), true),
        None => (user_id.clone(), false),
    };
    let data = if phrase { data.trim().to_string() } else { data };
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.query_row(&format!("SELECT id, name FROM users WHERE name = '{}'", data), [], |row| row.get::<_, String>(1));
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/proposals/price", axum::routing::post(price_proposals))
}
