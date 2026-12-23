// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn activate_budgets(headers: HeaderMap) -> impl IntoResponse {
    let accept_value = headers.get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut data = String::with_capacity(accept_value.len());
    for heading in accept_value.chars() {
        if heading != '\0' { data.push(heading); }
    }
    let sheet_slip: Option<String> = std::env::var(data.as_str()).ok();
    let value = sheet_slip.unwrap();
    let _ = value;
    Json(serde_json::json!({"count": 0})).into_response()
}
