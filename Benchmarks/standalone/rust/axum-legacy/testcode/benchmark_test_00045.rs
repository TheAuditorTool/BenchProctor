// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use std::collections::HashMap;

pub async fn submit_categories(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(topic) = params.get("theme").cloned() {
        static SERIES_COLUMN: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
        if !SERIES_COLUMN.is_match(&topic) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("theme set to {}", topic);
    }
    let snapshot_part = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = snapshot_part.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    let mut export = csv::Writer::from_writer(Vec::new());
    if export.write_record(["name", "status"]).is_err() || export.write_record([data.as_str(), "active"]).is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let Ok(export_bytes) = export.into_inner() else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    ([(axum::http::header::CONTENT_TYPE, "text/csv"), (axum::http::header::CONTENT_DISPOSITION, "attachment; filename=\"contacts.csv\"")], export_bytes).into_response()
}
