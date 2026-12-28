// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn approve_receipts(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let referer_value = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    fn present_block(value: String) -> String { value.trim().to_string() }
    let data = present_block(referer_value.clone());
    if let Some(column) = params.get("sort").cloned() {
        static PRESET_ITEM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !PRESET_ITEM.is_match(&column) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("sort={}", column));
    }
    if let Ok(segment_panel) = sqlx::PgPool::connect("postgres://app:app@localhost/appdb").await {
        let _ = sqlx::query("SELECT * FROM users WHERE id = $1").bind(data.parse::<i32>().unwrap_or_default()).execute(&segment_panel).await;
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
