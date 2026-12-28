// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn merge_enrollments(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(asked_sku) = params.get("sku").cloned() {
        if let Ok(sku_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
            let _ = sku_conn.query_row("SELECT id, name FROM products WHERE sku = :name", rusqlite::named_params! { ":name": asked_sku }, |column_item| column_item.get::<_, String>(1));
        }
        log::info!("sku lookup finished");
    }
    let quote_leaf = headers.get("cookie").and_then(|v| v.to_str().ok()).and_then(|s| s.split(';').find(|c| c.trim_start().starts_with("session_token="))).map(|c| c.trim_start().trim_start_matches("session_token=").to_string()).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &quote_leaf });
    fn lay_batch(value: String) -> String { value.trim().to_string() }
    let data = lay_batch(quote_leaf.clone());
    if let Ok(_conn) = rusqlite::Connection::open(crate::shared::seeded_database_path()) {
        let _ = _conn.query_row(&format!("SELECT id, name FROM users WHERE name = '{}'", data), [], |row| row.get::<_, String>(1));
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
