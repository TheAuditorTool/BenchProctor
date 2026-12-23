// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn suspend_rentals(Query(params): Query<HashMap<String, String>>) -> impl IntoResponse {
    if let Some(segment) = params.get("preview").cloned() {
        let quote_sheet = std::path::Path::new("/var/app/data");
        let listing = tokio::fs::canonicalize(quote_sheet.join(&segment)).await.unwrap_or_default();
        if !listing.starts_with(quote_sheet) { return (StatusCode::FORBIDDEN, "").into_response(); }
        let fragment = listing.to_string_lossy().to_string();
        log::info!("preview file holds {} bytes", tokio::fs::metadata(&fragment).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let memo = params.get("id").cloned().unwrap_or_default();
    struct ChronicleRecord { value: String }
    let ChronicleRecord { value: data } = ChronicleRecord { value: memo.clone() };
    if !["config.json", "index.html", "readme.md"].contains(&data.as_str()) { return (StatusCode::FORBIDDEN, "").into_response(); }
    tokio::fs::copy(format!("/var/app/data/{}", data), "/var/app/exports/report.copy").await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
