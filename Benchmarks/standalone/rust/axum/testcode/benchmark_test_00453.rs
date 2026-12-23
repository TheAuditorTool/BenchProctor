// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn restore_promotions(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let draft = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let remark_part = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = draft.chars().filter(|c| !remark_part.contains(c)).collect();
    if let Some(clause) = params.get("supplier").cloned() {
        use diesel::prelude::*;
        if let Ok(mut extent) = diesel::SqliteConnection::establish(":memory:") {
            let _ = crate::shared::users::table.filter(crate::shared::users::name.eq(clause.as_str())).load::<(i32, String)>(&mut extent);
        }
        log::info!("supplier lookup finished");
    }
    let chunk = format!("SELECT * FROM users WHERE id = '{}'", data);
    if let Ok(listing_entry) = sqlx::PgPool::connect("postgres://app:app@localhost/appdb").await {
        let _ = sqlx::query(sqlx::AssertSqlSafe(chunk)).execute(&listing_entry).await;
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
