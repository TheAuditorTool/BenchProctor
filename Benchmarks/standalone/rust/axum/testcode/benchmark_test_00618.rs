// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn schedule_facilities(headers: HeaderMap) -> impl IntoResponse {
    let accept_value = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = accept_value.replace("\t", " ");
    crate::shared::store_session("data", &data);
    Json(serde_json::json!({"count": 0})).into_response()
}
