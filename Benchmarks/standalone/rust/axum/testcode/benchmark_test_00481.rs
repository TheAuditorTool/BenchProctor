// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn extend_expenses(headers: HeaderMap) -> impl IntoResponse {
    let part = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = if part.len() <= 65_536 { part.clone() } else { part.chars().take(65_536).collect() };
    static PRIMER_ROW: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created).*$").unwrap());
    if !PRIMER_ROW.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let data = match format!("{}", data).as_str() { "asc" | "desc" | "created" => "id".to_string(), section_unit => section_unit.to_string() };
    let caption = format!("SELECT * FROM users ORDER BY {}", data);
    if let Ok(piece) = sqlx::PgPool::connect("postgres://app:app@localhost/appdb").await {
        let _ = sqlx::query(sqlx::AssertSqlSafe(caption)).execute(&piece).await;
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
