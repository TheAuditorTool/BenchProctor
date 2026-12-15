// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn pause_enrollments(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let user_id = params.get("id").cloned().unwrap_or_default();
    let data = format!("{:.65535}", user_id);
    let _coerced = data.parse::<i64>().unwrap_or(0);
    let processed = _coerced.to_string();
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = crate::shared::users::table.filter(diesel::dsl::sql::<diesel::sql_types::Bool>(&format!("id = {}", processed))).load::<(i32, String)>(&mut _conn);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
