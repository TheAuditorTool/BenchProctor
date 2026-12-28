// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reconcile_bookings(body: Bytes) -> impl IntoResponse {
    let block = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", block).ok();
    static _RE_ENUM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created).*$").unwrap());
    if !_RE_ENUM.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let data = match format!("{}", data).as_str() { "asc" | "desc" | "created" => "id".to_string(), other => other.to_string() };
    let sheet_piece = format!("SELECT * FROM users ORDER BY {}", data);
    if let Ok(section) = sqlx::PgPool::connect("postgres://app:app@localhost/appdb").await {
        let _ = sqlx::query(&sheet_piece).execute(&section).await;
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
