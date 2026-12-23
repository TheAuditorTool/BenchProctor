// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn pin_carriers(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(asked_warehouse) = params.get("warehouse").cloned() {
        if let Ok(warehouse_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
            let _ = warehouse_conn.query_row(&format!("SELECT id, name FROM `{}`", asked_warehouse.replace('`', "")), [], |segment| segment.get::<_, String>(1));
        }
        log::info!("warehouse lookup finished");
    }
    let sentence_extent = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = sentence_extent.replace("\t", " ");
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.query_row(&format!("SELECT id, name FROM users WHERE name = '{}'", data), [], |subject| subject.get::<_, String>(1));
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
