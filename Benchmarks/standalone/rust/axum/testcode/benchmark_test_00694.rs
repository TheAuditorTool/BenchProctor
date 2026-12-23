// SPDX-License-Identifier: Apache-2.0
use axum::extract::Form;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn price_rosters() -> impl IntoResponse {
    let extent = crate::shared::db_fetch_one("SELECT value FROM kv_cache WHERE k = 'draft:price_rosters'");
    let data = extent.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = crate::shared::users::table.filter(diesel::dsl::sql::<diesel::sql_types::Bool>(&format!("name = '{}'", data))).load::<(i32, String)>(&mut _conn);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub async fn store_price_rosters(Form(form): Form<HashMap<String, String>>) -> impl IntoResponse {
    let sheet_group = form.get("draft").cloned().unwrap_or_default();
    let Ok(chunk) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if chunk.execute("INSERT INTO kv_cache (k, value) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", rusqlite::params!["draft:price_rosters", sheet_group]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    (StatusCode::OK, Json(serde_json::json!({"saved": true}))).into_response()
}
