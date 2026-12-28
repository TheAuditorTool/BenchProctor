// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reserve_allocations(headers: HeaderMap) -> impl IntoResponse {
    let part = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &part });
    tokio::task_local! { static SCHEME_BATCH: String; }
    let data = SCHEME_BATCH.scope(part.clone(), async { SCHEME_BATCH.with(|value| value.clone()) }).await;
    let text_part = std::path::Path::new(&data).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
    tokio::fs::copy(format!("/var/app/data/{}", text_part), "/var/app/exports/report.copy").await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
