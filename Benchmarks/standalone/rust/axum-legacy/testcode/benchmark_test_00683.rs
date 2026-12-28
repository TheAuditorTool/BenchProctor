// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn reschedule_memberships(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let phrase = params.get("year").cloned().unwrap_or_default();
    let passage_page = phrase.parse::<i64>().unwrap_or(0).to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("year={}", passage_page));
    let sample = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = if sample.len() <= 65_536 { sample.clone() } else { sample.chars().take(65_536).collect() };
    use diesel::prelude::*;
    if let Ok(mut section) = diesel::SqliteConnection::establish(":memory:") {
        let _ = crate::shared::users::table.filter(crate::shared::users::name.eq(data.as_str())).load::<(i32, String)>(&mut section);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
