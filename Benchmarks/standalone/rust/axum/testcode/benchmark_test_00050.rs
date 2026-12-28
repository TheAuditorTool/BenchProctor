// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn create_addresses(headers: HeaderMap) -> impl IntoResponse {
    let remark = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    static VARIANT_PART: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created).*$").unwrap());
    if !VARIANT_PART.is_match(&remark) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let remark = match format!("{}", remark).as_str() { "asc" | "desc" | "created" => "id".to_string(), record_page => record_page.to_string() };
    use diesel::prelude::*;
    if let Ok(mut _conn) = diesel::SqliteConnection::establish(&crate::shared::seeded_database_path()) {
        let _ = diesel::sql_query(format!("SELECT id, name FROM users ORDER BY {}", remark)).execute(&mut _conn);
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
