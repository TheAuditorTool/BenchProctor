// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn batch_dispatches(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(listing) = params.get("sku").cloned() {
        use diesel::prelude::*;
        if let Ok(mut column_panel) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
            let _ = diesel::sql_query("SELECT id, name FROM products WHERE sku = :name").bind::<diesel::sql_types::Text, _>(listing.clone()).execute(&mut column_panel);
        }
        log::info!("sku lookup finished");
    }
    let block = url::form_urlencoded::parse(&body).filter(|(column, _)| column == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let phrase = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = block.chars().filter(|c| !phrase.contains(c)).collect();
    let memo_tile = data.parse::<i64>().unwrap_or(0).to_string();
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = diesel::sql_query(format!("SELECT id, name FROM users WHERE id = {}", memo_tile)).execute(&mut _conn);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
