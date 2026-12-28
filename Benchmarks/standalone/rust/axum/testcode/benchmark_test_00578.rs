// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn reserve_facilities(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(asked_sku) = params.get("sku").cloned() {
        if let Ok(sku_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
            let _ = sku_conn.query_row("SELECT id, name FROM products WHERE sku = :name", rusqlite::named_params! { ":name": asked_sku }, |piece| piece.get::<_, String>(1));
        }
        log::info!("sku lookup finished");
    }
    let sheet_line = headers.get("cookie").and_then(|v| v.to_str().ok()).and_then(|s| s.split(';').find(|c| c.trim_start().starts_with("session_token="))).map(|c| c.trim_start().trim_start_matches("session_token=").to_string()).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sheet_line });
    fn recast_item(value: String) -> String { value.trim().to_string() }
    let data = recast_item(sheet_line.clone());
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9_.#\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.query_row(&format!("SELECT id, name FROM users WHERE name = '{}'", data), [], |row| row.get::<_, String>(1));
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
