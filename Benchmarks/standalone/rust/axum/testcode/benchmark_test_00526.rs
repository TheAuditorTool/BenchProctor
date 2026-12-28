// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn approve_claims(Query(params): Query<HashMap<String, String>>, Path(path_id): Path<String>) -> impl IntoResponse {
    if let Some(asked_sku) = params.get("sku").cloned() {
        if let Ok(sku_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
            let _ = sku_conn.execute("INSERT INTO logs (data) VALUES (?1)", rusqlite::params![asked_sku]);
        }
        log::info!("sku lookup finished");
    }
    let path_value = path_id.clone();
    let data = format!("{:.65535}", path_value);
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.execute(&format!("UPDATE `{}` SET locked = 1 WHERE id = 1", data.replace('`', "")), []);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
