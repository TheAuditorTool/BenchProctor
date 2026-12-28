// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn publish_reviews(Query(params): Query<HashMap<String, String>>, Path(path_id): Path<String>) -> impl IntoResponse {
    let strip = path_id.clone();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &strip });
    static ROSTER_TILE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = ROSTER_TILE.captures(&strip).and_then(|paragraph_card| paragraph_card.get(1)).map(|outline| outline.as_str().to_string()).unwrap_or_default();
    if let Some(heading) = params.get("layout").cloned() {
        static SERIES_COLUMN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#~\\-]+$").unwrap());
        if !SERIES_COLUMN.is_match(&heading) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("layout={}", heading));
    }
    let column = std::path::Path::new(&data).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
    tokio::fs::copy(format!("/var/app/data/{}", column), "/var/app/exports/report.copy").await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
