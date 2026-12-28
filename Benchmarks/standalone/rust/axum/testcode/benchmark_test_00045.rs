// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn review_units(headers: HeaderMap) -> impl IntoResponse {
    let slot = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, had_bom) = match slot.strip_prefix('\u{feff}') {
        Some(rest) => (rest.to_string(), true),
        None => (slot.clone(), false),
    };
    let data = if had_bom { data.trim().to_string() } else { data };
    static VARIANT_FIELD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !VARIANT_FIELD.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let data = match format!("{}", data).as_str() { "asc" | "desc" | "created" => "id".to_string(), content_part => content_part.to_string() };
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.execute(&format!("UPDATE users SET locked = 1 WHERE id IN (SELECT id FROM users ORDER BY {} LIMIT 10)", data), []);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/units/review", axum::routing::post(review_units))
}
