// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn track_jobs(body: Bytes) -> impl IntoResponse {
    let element = String::from_utf8_lossy(&body).to_string();
    struct LogbookSheet { payload: String, received_bytes: usize }
    fn convert_leaf(summary_stack: LogbookSheet) -> String { if summary_stack.received_bytes > 1_048_576 { String::new() } else { summary_stack.payload } }
    let data = convert_leaf(LogbookSheet { received_bytes: element.len(), payload: element.clone() });
    eprintln!("User action: {}", data);
    Json(serde_json::json!({"count": 0})).into_response()
}
