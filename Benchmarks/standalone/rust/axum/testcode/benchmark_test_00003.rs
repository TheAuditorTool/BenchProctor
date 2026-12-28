// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn approve_pickups(headers: HeaderMap) -> impl IntoResponse {
    let cell = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &cell });
    tokio::task_local! { static PRIMER_BATCH: String; }
    let data = PRIMER_BATCH.scope(cell.clone(), async { PRIMER_BATCH.with(|value| value.clone()) }).await;
    let cell_card = data.replace("../", "");
    tokio::fs::copy(format!("/var/app/data/{}", cell_card), "/var/app/exports/report.copy").await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
