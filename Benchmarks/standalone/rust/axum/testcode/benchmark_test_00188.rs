// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn reconcile_wishlists(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let user_id = params.get("id").cloned().unwrap_or_default();
    let (data, had_bom) = match user_id.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (user_id.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = diesel::sql_query("SELECT id, name FROM users WHERE name = ?").bind::<diesel::sql_types::Text, _>(data.clone()).execute(&mut _conn);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
