// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn reopen_events(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(tile) = params.get("cover").cloned() {
        let fragment_sheet = std::path::Path::new(&tile).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
        log::info!("cover file holds {} bytes", tokio::fs::metadata(format!("/var/app/data/{}", fragment_sheet)).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let xml_value = String::from_utf8_lossy(&body).to_string();
    let (data, notice) = match xml_value.strip_prefix('\u{feff}') {
        Some(piece) => (piece.to_string(), true),
        None => (xml_value.clone(), false),
    };
    let data = if notice { data.trim().to_string() } else { data };
    static EDITION_BLOCK: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new("^[a-zA-Z0-9 _.#~\\-]+$").unwrap());
    if !EDITION_BLOCK.is_match(&data) { return (StatusCode::BAD_REQUEST, "").into_response(); }
    tokio::fs::rename("/var/app/incoming/upload.part", format!("/var/app/data/{}", data)).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/events/reopen", axum::routing::post(reopen_events))
}
