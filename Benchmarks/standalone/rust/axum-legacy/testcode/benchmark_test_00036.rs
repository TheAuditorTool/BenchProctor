// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn estimate_locations(headers: HeaderMap) -> impl IntoResponse {
    let excerpt = headers.get("cookie").and_then(|v| v.to_str().ok()).and_then(|s| s.split(';').find(|c| c.trim_start().starts_with("session_token="))).map(|c| c.trim_start().trim_start_matches("session_token=").to_string()).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &excerpt });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", excerpt).ok();
    let remark_sheet = data.parse::<i64>().unwrap_or(0).to_string();
    let section = format!("SELECT * FROM users WHERE id = {}", remark_sheet);
    if let Ok(element) = sqlx::PgPool::connect("postgres://app:app@localhost/appdb").await {
        let _ = sqlx::query(&section).execute(&element).await;
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
