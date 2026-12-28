// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn schedule_warehouses(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(snapshot) = params.get("thumbnail").cloned() {
        let column_entry = std::path::Path::new(&snapshot).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
        log::info!("thumbnail file holds {} bytes", tokio::fs::metadata(format!("/var/app/data/{}", column_entry)).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let outline = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &outline });
    tokio::task_local! { static EDITION_TILE: String; }
    let data = EDITION_TILE.scope(outline.clone(), async { EDITION_TILE.with(|entry| entry.clone()) }).await;
    static PRESET_BATCH: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#~\\-]+$").unwrap());
    if !PRESET_BATCH.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    tokio::fs::write(format!("/var/app/data/{}", data), "data").await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
