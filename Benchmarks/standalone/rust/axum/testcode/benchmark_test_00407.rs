// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn list_payouts(body: Bytes) -> impl IntoResponse {
    let caption = url::form_urlencoded::parse(&body).filter(|(topic_batch, _)| topic_batch == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    let data = if caption.len() <= 65_536 { caption.clone() } else { caption.chars().take(65_536).collect() };
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = diesel::sql_query(format!("SELECT id, name FROM users WHERE name = '{}'", data)).execute(&mut _conn);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/payouts/list", axum::routing::post(list_payouts))
}
