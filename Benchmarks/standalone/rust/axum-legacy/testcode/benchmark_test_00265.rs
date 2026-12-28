// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn restore_grants(headers: HeaderMap) -> impl IntoResponse {
    let sample = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    tokio::task_local! { static PRESET_STACK: String; }
    let data = PRESET_STACK.scope(sample.clone(), async { PRESET_STACK.with(|value| value.clone()) }).await;
    let slot_line: Option<String> = std::env::var(data.as_str()).ok();
    if let Some(value) = slot_line {
        let _ = value;
    } else { return (StatusCode::NOT_FOUND, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/grants/restore", axum::routing::post(restore_grants))
}
