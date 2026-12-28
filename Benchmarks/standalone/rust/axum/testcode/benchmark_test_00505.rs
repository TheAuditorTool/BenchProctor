// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reopen_visits(body: Bytes) -> impl IntoResponse {
    let chunk = url::form_urlencoded::parse(&body).filter(|(slot_item, _)| slot_item == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let data = if chunk.len() <= 65_536 { chunk.clone() } else { chunk.chars().take(65_536).collect() };
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = diesel::sql_query(format!("SELECT id, name FROM `{}`", data.replace('`', ""))).execute(&mut _conn);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
