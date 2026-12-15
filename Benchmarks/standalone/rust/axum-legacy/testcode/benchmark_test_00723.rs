// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn pin_receipts(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let user_id = params.get("id").cloned().unwrap_or_default();
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.query_row("SELECT id, name FROM users WHERE name = :name", rusqlite::named_params! { ":name": user_id }, |row| row.get::<_, String>(1));
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
