// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn cancel_budgets(headers: HeaderMap) -> impl IntoResponse {
    let strip = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let heading_part = strip.trim();
    let data = match heading_part.len() {
        0 => String::new(),
        n if n > 65_536 => heading_part.chars().take(65_536).collect(),
        _ => heading_part.to_string(),
    };
    tokio::fs::rename("/var/app/incoming/upload.part", format!("/var/app/data/{}", data)).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/budgets/cancel", axum::routing::post(cancel_budgets))
}
