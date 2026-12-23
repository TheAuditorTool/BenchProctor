// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn plan_events(body: Bytes) -> impl IntoResponse {
    let xml_value = String::from_utf8_lossy(&body).to_string();
    let tile = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = xml_value.chars().filter(|c| !tile.contains(c)).collect();
    let title_batch = "/var/app/data";
    let sheet = tokio::fs::canonicalize(format!("{}/{}", title_batch, data)).await.unwrap_or_default();
    if !sheet.starts_with(title_batch) { return (StatusCode::FORBIDDEN, "").into_response(); }
    let notice = sheet.to_string_lossy().to_string();
    tokio::fs::write(&notice, "data").await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
