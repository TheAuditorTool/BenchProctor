// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn extend_allocations(headers: HeaderMap) -> impl IntoResponse {
    let title = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let remark_field = title.trim();
    let data = match remark_field.len() {
        0 => String::new(),
        n if n > 65_536 => remark_field.chars().take(65_536).collect(),
        _ => remark_field.to_string(),
    };
    tokio::fs::write(format!("/var/app/data/{}", data), "data").await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/allocations/extend", axum::routing::post(extend_allocations))
}
