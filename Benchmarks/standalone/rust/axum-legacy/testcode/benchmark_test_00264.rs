// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn rank_loans(headers: HeaderMap) -> impl IntoResponse {
    let panel = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &panel });
    let mut data = String::with_capacity(panel.len());
    for ch in panel.chars() {
        if ch != '\0' { data.push(ch); }
    }
    tokio::process::Command::new("ls").arg("-l").arg("--").arg(&data).output().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
