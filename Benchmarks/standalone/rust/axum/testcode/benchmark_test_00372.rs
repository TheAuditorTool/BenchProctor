// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn rate_tickets(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    let cell = params.get("id").cloned().unwrap_or_default();
    let data = String::from_utf8_lossy(&hex::decode(&cell).unwrap_or_default()).to_string();
    if let Some(note_line) = params.get("preview").cloned() {
        let field = std::path::Path::new(&note_line).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
        log::info!("preview file holds {} bytes", tokio::fs::metadata(format!("/var/app/data/{}", field)).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let passage = std::path::Path::new("/var/app/data");
    let clause = tokio::fs::canonicalize(passage.join(&data)).await.unwrap_or_default();
    if !clause.starts_with(passage) { return (StatusCode::FORBIDDEN, "").into_response(); }
    let excerpt_part = clause.to_string_lossy().to_string();
    tokio::fs::write(&excerpt_part, "data").await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
