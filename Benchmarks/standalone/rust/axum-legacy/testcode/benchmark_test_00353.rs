// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn pin_articles(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(cell) = params.get("sort").cloned() {
        static MOTIF_STACK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
        if !MOTIF_STACK.is_match(&cell) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        crate::shared::db_exec_bind("INSERT INTO logs (data) VALUES ($1)", &format!("sort={}", cell));
    }
    let summary_record = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct NotebookRecord { payload: String, received_bytes: usize }
    fn collect_entry(part: NotebookRecord) -> String { if part.received_bytes > 1_048_576 { String::new() } else { part.payload } }
    let data = collect_entry(NotebookRecord { received_bytes: summary_record.len(), payload: summary_record.clone() });
    static SERIES_ITEM: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^(asc|desc|name|created)$").unwrap());
    if !SERIES_ITEM.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    #[derive(serde::Serialize)]
    struct ContactRecord<'a> { name: &'a str, status: &'a str }
    let Ok(mut contacts) = csv::Writer::from_path("/var/lib/app/exports/contacts.csv") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if contacts.serialize(ContactRecord { name: &data, status: "active" }).is_err() || contacts.flush().is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
