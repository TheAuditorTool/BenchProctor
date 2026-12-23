// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn unlock_venues(body: Bytes) -> impl IntoResponse {
    let part = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &part });
    tokio::task_local! { static SCHEME_RECORD: String; }
    let data = SCHEME_RECORD.scope(part.clone(), async { SCHEME_RECORD.with(|detail_block| detail_block.clone()) }).await;
    let record = data.replace("../", "");
    tokio::fs::remove_file(format!("/var/app/data/{}", record)).await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/venues/unlock", axum::routing::post(unlock_venues))
}
