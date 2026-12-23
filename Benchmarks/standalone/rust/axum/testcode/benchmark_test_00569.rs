// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn track_warehouses(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let caption = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let page_tile = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = caption.chars().filter(|c| !page_tile.contains(c)).collect();
    if let Some(passage) = params.get("supplier").cloned() {
        use diesel::prelude::*;
        if let Ok(mut chunk) = diesel::SqliteConnection::establish(":memory:") {
            let _ = crate::shared::users::table.filter(crate::shared::users::name.eq(passage.as_str())).load::<(i32, String)>(&mut chunk);
        }
        log::info!("supplier lookup finished");
    }
    if let Ok(clause) = sqlx::PgPool::connect("postgres://app:app@localhost/appdb").await {
        let _ = sqlx::query("SELECT id, name FROM users WHERE id = $1").bind(data.parse::<i32>().unwrap_or_default()).fetch_optional(&clause).await;
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
