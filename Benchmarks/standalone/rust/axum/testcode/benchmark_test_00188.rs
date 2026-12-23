// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn assign_workorders(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    if let Some(sentence) = params.get("view").cloned() {
        static SCHEME_TILE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#%]+$").unwrap());
        if !SCHEME_TILE.is_match(&sentence) { return (StatusCode::BAD_REQUEST, "").into_response(); }
        log::info!("view set to {}", sentence);
    }
    let segment_sheet = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    tokio::task_local! { static AGENDA_BLOCK: String; }
    let data = AGENDA_BLOCK.scope(segment_sheet.clone(), async { AGENDA_BLOCK.with(|value| value.clone()) }).await;
    let mut record = data.clone();
    if record.starts_with(['=', '+', '-', '@', '\t', '\r']) {
        record = format!("'{}", record);
    }
    #[derive(serde::Serialize)]
    struct ContactRecord<'a> { name: &'a str, status: &'a str }
    let Ok(mut contacts) = csv::Writer::from_path("/var/lib/app/exports/contacts.csv") else { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); };
    if contacts.serialize(ContactRecord { name: &record, status: "active" }).is_err() || contacts.flush().is_err() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
