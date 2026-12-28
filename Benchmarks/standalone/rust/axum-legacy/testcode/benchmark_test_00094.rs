// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn transfer_terms(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(listing) = params.get("sku").cloned() {
        use diesel::prelude::*;
        if let Ok(mut outline_card) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
            let _ = diesel::sql_query("SELECT id, name FROM products WHERE sku = :name").bind::<diesel::sql_types::Text, _>(listing.clone()).execute(&mut outline_card);
        }
        log::info!("sku lookup finished");
    }
    let sample = url::form_urlencoded::parse(&body).filter(|(phrase, _)| phrase == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let note = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = sample.chars().filter(|c| !note.contains(c)).collect();
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = diesel::sql_query(format!("SELECT id, name FROM users WHERE id = {}", data)).execute(&mut _conn);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
