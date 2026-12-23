// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn plan_guests(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(excerpt) = params.get("sort").cloned() {
        static SERIES_STRIP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !SERIES_STRIP.is_match(&excerpt) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("sort set to {}", excerpt);
    }
    let json_value = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = if json_value.len() <= 65_536 { json_value.clone() } else { json_value.chars().take(65_536).collect() };
    use diesel::prelude::*;
    if let Ok(mut memo_column) = diesel::SqliteConnection::establish(":memory:") {
        let _ = crate::shared::users::table.filter(crate::shared::users::name.eq(data.as_str())).load::<(i32, String)>(&mut memo_column);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
