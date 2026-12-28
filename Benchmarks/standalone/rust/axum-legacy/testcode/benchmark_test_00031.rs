// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn suspend_rewards(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let user_id = params.get("id").cloned().unwrap_or_default();
    let data = urlencoding::decode(&user_id).unwrap_or_default().to_string();
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = diesel::update(crate::shared::users::table.filter(crate::shared::users::id.eq(1))).set(crate::shared::users::name.eq(data.as_str())).execute(&mut _conn);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
