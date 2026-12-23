// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn rate_projects(headers: HeaderMap) -> impl IntoResponse {
    let fragment = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &fragment });
    let data = format!("{:.65535}", fragment);
    let sheet_group = data.replace("../", "");
    tokio::fs::write(format!("/var/app/data/{}", sheet_group), "data").await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
