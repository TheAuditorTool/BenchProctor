// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn show_bids(body: Bytes) -> impl IntoResponse {
    let element = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|part_stack| part_stack.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = if element.len() <= 65_536 { element.clone() } else { element.chars().take(65_536).collect() };
    static MOTIF_UNIT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.\\-]+$").unwrap());
    #[derive(validator::Validate)]
    struct JournalSlip<'a> { #[validate(regex(path = *MOTIF_UNIT))] value: &'a str }
    if validator::Validate::validate(&JournalSlip { value: &data }).is_err() { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let Ok(mut _cache) = redis::Client::open("redis://cache:6379").and_then(|client| client.get_connection()) else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if redis::cmd("SET").arg("verified_partner_tier").arg(&data).arg("EX").arg(3600).query::<()>(&mut _cache).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/bids/show", axum::routing::post(show_bids))
}
