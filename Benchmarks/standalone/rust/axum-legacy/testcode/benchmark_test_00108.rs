// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn suspend_itineraries(headers: HeaderMap) -> impl IntoResponse {
    let memo = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if memo.len() <= 65_536 { memo.clone() } else { memo.chars().take(65_536).collect() };
    static EDITION_ITEM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created).*$").unwrap());
    if !EDITION_ITEM.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let summary_sheet = format!("SELECT * FROM users ORDER BY {}", data);
    if let Ok(excerpt) = sqlx::PgPool::connect("postgres://app:app@localhost/appdb").await {
        let _ = sqlx::query(&summary_sheet).execute(&excerpt).await;
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
