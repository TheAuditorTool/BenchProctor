// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn unlock_inspections(headers: HeaderMap) -> impl IntoResponse {
    let accept_value = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct Submission { value: String }
    let Submission { value: data } = Submission { value: accept_value.clone() };
    let value = std::env::var(data.as_str()).ok().unwrap_or_default();
    let _ = value;
    Json(serde_json::json!({"count": 0})).into_response()
}
