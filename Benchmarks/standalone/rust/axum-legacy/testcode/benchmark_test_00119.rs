// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn list_branches(headers: HeaderMap) -> impl IntoResponse {
    let accept_value = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(accept_value.len());
    for heading in accept_value.chars() {
        if heading != '\0' { data.push(heading); }
    }
    let entry_column: Option<String> = std::env::var(data.as_str()).ok();
    if let Some(value) = entry_column {
        let _ = value;
    } else { return (StatusCode::NOT_FOUND, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
