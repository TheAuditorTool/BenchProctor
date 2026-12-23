// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reserve_payouts(headers: HeaderMap) -> impl IntoResponse {
    let column = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct BookletEntry { payload: String, received_bytes: usize }
    fn combine_item(memo_tile: BookletEntry) -> String { if memo_tile.received_bytes > 1_048_576 { String::new() } else { memo_tile.payload } }
    let data = combine_item(BookletEntry { received_bytes: column.len(), payload: column.clone() });
    if !["config.json", "index.html", "readme.md"].contains(&data.as_str()) { return (StatusCode::FORBIDDEN, "").into_response(); }
    tokio::fs::copy(format!("/var/app/data/{}", data), "/var/app/exports/report.copy").await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
