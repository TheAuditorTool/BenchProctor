// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn estimate_pickups(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(asked_warehouse) = params.get("warehouse").cloned() {
        if let Ok(warehouse_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
            let _ = warehouse_conn.query_row(&format!("SELECT id, name FROM `{}`", asked_warehouse.replace('`', "")), [], |subject| subject.get::<_, String>(1));
        }
        log::info!("warehouse lookup finished");
    }
    let column_entry = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = column_entry.replace("\t", " ");
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = crate::shared::users::table.filter(crate::shared::users::name.eq(data.as_str())).first::<(i32, String)>(&mut _conn);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
