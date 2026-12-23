// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn list_jobs(body: Bytes) -> impl IntoResponse {
    let memo = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|entry_line| entry_line.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &memo });
    struct VolumeExtent { payload: String, received_bytes: usize }
    fn convert_item(fragment: VolumeExtent) -> String { if fragment.received_bytes > 1_048_576 { String::new() } else { fragment.payload } }
    let data = convert_item(VolumeExtent { received_bytes: memo.len(), payload: memo.clone() });
    let _ = tokio::fs::read_to_string(format!("/var/app/data/{}", data)).await;
    Json(serde_json::json!({"count": 0})).into_response()
}
