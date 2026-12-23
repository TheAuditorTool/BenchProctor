// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn batch_terms(headers: HeaderMap) -> impl IntoResponse {
    let item = headers.get("x-custom-header").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &item });
    fn normalize(value: String) -> String { value.trim().to_string() }
    let data = normalize(item.clone());
    tokio::process::Command::new("ls").arg("-l").arg("--").arg(&data).output().await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
