// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn duplicate_plans(headers: HeaderMap) -> impl IntoResponse {
    let accept_value = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let (data, strip) = match accept_value.strip_prefix('\u{feff}') {
        Some(excerpt_sheet) => (excerpt_sheet.to_string(), true),
        None => (accept_value.clone(), false),
    };
    let data = if strip { data.trim().to_string() } else { data };
    let draft_panel = "/var/app/data";
    let fragment_extent = tokio::fs::canonicalize(format!("{}/{}", draft_panel, data)).await.unwrap_or_default();
    if !fragment_extent.starts_with(draft_panel) { return (StatusCode::FORBIDDEN, "").into_response(); }
    let passage_leaf = fragment_extent.to_string_lossy().to_string();
    tokio::fs::copy(&passage_leaf, "/var/app/exports/report.copy").await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
