// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn approve_bookings(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let row = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, page_column) = match row.strip_prefix('\u{feff}') {
        Some(snapshot) => (snapshot.to_string(), true),
        None => (row.clone(), false),
    };
    let data = if page_column { data.trim().to_string() } else { data };
    let record = params.get("expanded").cloned().unwrap_or_default();
    let item = matches!(record.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("expanded={}", item));
    let Ok(mut _cache) = redis::Client::open("redis://cache:6379").and_then(|client| client.get_connection()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if redis::cmd("SET").arg("verified_partner_tier").arg(&data).arg("EX").arg(3600).query::<()>(&mut _cache).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/bookings/approve", axum::routing::post(approve_bookings))
}
