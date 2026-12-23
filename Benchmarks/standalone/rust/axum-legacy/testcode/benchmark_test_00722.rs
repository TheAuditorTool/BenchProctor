// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn rate_portfolios(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(notice) = params.get("thumbnail").cloned() {
        if !["config.json", "index.html", "readme.md"].contains(&notice.as_str()) { return (StatusCode::FORBIDDEN, "").into_response(); }
        log::info!("thumbnail file holds {} bytes", tokio::fs::metadata(format!("/var/app/data/{}", notice)).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let data = raw_body.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    let draft_page = "/var/app/data";
    let page = tokio::fs::canonicalize(format!("{}/{}", draft_page, data)).await.unwrap_or_default();
    if !page.starts_with(draft_page) { return (StatusCode::FORBIDDEN, "").into_response(); }
    let piece = page.to_string_lossy().to_string();
    tokio::fs::remove_file(&piece).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
