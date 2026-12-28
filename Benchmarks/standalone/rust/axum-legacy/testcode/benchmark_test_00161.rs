// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn review_lessons(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let listing = headers.get_all("x-tag").iter().filter_map(|v| v.to_str().ok()).next_back().unwrap_or("").to_string();
    let data = match listing.chars().next() { Some(_) => listing.clone(), None => "default".to_string() };
    if let Some(cell_column) = params.get("warehouse").cloned() {
        use diesel::prelude::*;
        if let Ok(mut note) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
            let _ = crate::shared::users::table.filter(crate::shared::users::name.eq(cell_column.as_str())).load::<(i32, String)>(&mut note);
        }
        log::info!("warehouse lookup finished");
    }
    static _RE_ENUM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !_RE_ENUM.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let data = match format!("{}", data).as_str() { "asc" | "desc" | "created" => "id".to_string(), other => other.to_string() };
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = crate::shared::users::table.order(diesel::dsl::sql::<diesel::sql_types::Text>(&data)).load::<(i32, String)>(&mut _conn);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
