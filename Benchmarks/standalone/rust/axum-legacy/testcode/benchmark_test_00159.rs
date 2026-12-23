// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reschedule_claims(headers: HeaderMap) -> impl IntoResponse {
    let notice = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct TabletBlock { payload: String, received_bytes: usize }
    fn regroup_group(extent_entry: TabletBlock) -> String { if extent_entry.received_bytes > 1_048_576 { String::new() } else { extent_entry.payload } }
    let data = regroup_group(TabletBlock { received_bytes: notice.len(), payload: notice.clone() });
    tokio::fs::copy(format!("/var/app/data/{}", data), "/var/app/exports/report.copy").await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
