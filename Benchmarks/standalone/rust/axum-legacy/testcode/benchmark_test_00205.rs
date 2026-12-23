// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn reserve_tenants(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(excerpt) = params.get("sort").cloned() {
        static ROSTER_BATCH: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !ROSTER_BATCH.is_match(&excerpt) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("sort set to {}", excerpt);
    }
    let json_value = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = if json_value.len() <= 65_536 { json_value.clone() } else { json_value.chars().take(65_536).collect() };
    let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let Ok(mut snapshot_column) = _conn.prepare(&format!("SELECT * FROM users WHERE name = '{}'", data)) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    let _ = snapshot_column.exists([]);
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/tenants/reserve", axum::routing::post(reserve_tenants))
}
