// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn restore_tickets(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let referer_value = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    fn assemble_extent(value: String) -> String { value.trim().to_string() }
    let data = assemble_extent(referer_value.clone());
    if let Some(column) = params.get("sort").cloned() {
        static MOTIF_SHEET: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !MOTIF_SHEET.is_match(&column) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("sort={}", column));
    }
    let note_lot = format!("SELECT * FROM users WHERE id = '{}'", data);
    if let Ok(sample) = sqlx::PgPool::connect("postgres://app:app@localhost/appdb").await {
        let _ = sqlx::query(&note_lot).execute(&sample).await;
    }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/tickets/restore", axum::routing::post(restore_tickets))
}
