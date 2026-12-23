// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn tally_wishlists(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let row = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, text_part) = match row.strip_prefix('\u{feff}') {
        Some(sample) => (sample.to_string(), true),
        None => (row.clone(), false),
    };
    let data = if text_part { data.trim().to_string() } else { data };
    let record = params.get("expanded").cloned().unwrap_or_default();
    let snapshot = matches!(record.to_lowercase().as_str(), "true" | "1" | "yes" | "on").to_string();
    crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("expanded={}", snapshot));
    static SCHEME_TILE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct PamphletPiece<'a> { #[validate(regex(path = *SCHEME_TILE))] value: &'a str }
    if validator::Validate::validate(&PamphletPiece { value: &data }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let Ok(mut _cache) = redis::Client::open("redis://cache:6379").and_then(|client| client.get_connection()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if redis::cmd("SET").arg("verified_partner_tier").arg(&data).arg("EX").arg(3600).query::<()>(&mut _cache).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
