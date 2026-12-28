// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn cancel_categories(headers: HeaderMap) -> impl IntoResponse {
    let outline = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    tokio::task_local! { static ALMANAC_GROUP: String; }
    let data = ALMANAC_GROUP.scope(outline.clone(), async { ALMANAC_GROUP.with(|value| value.clone()) }).await;
    let text_block: Option<String> = std::env::var(data.as_str()).ok();
    let value = text_block.unwrap();
    let _ = value;
    Json(serde_json::json!({"count": 0})).into_response()
}
