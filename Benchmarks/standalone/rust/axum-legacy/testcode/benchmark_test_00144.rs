// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn assign_trips(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let json_value = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = serde_json::from_str::<serde_json::Value>(&json_value)
        .ok().and_then(|v| v["value"].as_str().map(|s| s.to_string())).unwrap_or_default();
    if let Some(asked_warehouse) = params.get("warehouse").cloned() {
        use diesel::prelude::*;
        if let Ok(mut warehouse_conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
            let _ = crate::shared::users::table.filter(diesel::dsl::sql::<diesel::sql_types::Bool>("name = ").bind::<diesel::sql_types::Text, _>(asked_warehouse.clone())).load::<(i32, String)>(&mut warehouse_conn);
        }
        log::info!("warehouse lookup finished");
    }
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = crate::shared::users::table.filter(diesel::dsl::sql::<diesel::sql_types::Bool>("name = ").bind::<diesel::sql_types::Text, _>(data.clone())).load::<(i32, String)>(&mut _conn);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
