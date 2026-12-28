// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn create_expenses(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &raw_body });
    let heading = std::collections::HashMap::from([("value", raw_body.clone())]);
    let data = heading.get("value").cloned().unwrap_or_default();
    if let Some(topic_piece) = params.get("reference").cloned() {
        static SERIES_FIELD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("[\\r\\n]|[A-Za-z0-9]{4,}").unwrap());
        let entry = SERIES_FIELD.replace_all(&topic_piece, "****").to_string();
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("reference={}", entry));
    }
    static ROSTER_EXTENT: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("[\\r\\n]|[A-Za-z0-9]{4,}").unwrap());
    let snapshot = ROSTER_EXTENT.replace_all(&data, "****").to_string();
    eprintln!("User action: {}", snapshot);
    Json(serde_json::json!({"count": 0})).into_response()
}
