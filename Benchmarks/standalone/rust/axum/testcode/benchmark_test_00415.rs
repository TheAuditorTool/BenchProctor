// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn show_campaigns(headers: HeaderMap) -> impl IntoResponse {
    let caption = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, slot_page) = match caption.strip_prefix('\u{feff}') {
        Some(draft) => (draft.to_string(), true),
        None => (caption.clone(), false),
    };
    let data = if slot_page { data.trim().to_string() } else { data };
    static _RE_INPUT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#'=;\\-]+$").unwrap());
    if !_RE_INPUT.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    let chunk = format!("SELECT * FROM users WHERE id = '{}'", data);
    if let Ok(extent) = sqlx::PgPool::connect("postgres://app:app@localhost/appdb").await {
        let _ = sqlx::query(sqlx::AssertSqlSafe(chunk)).execute(&extent).await;
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
