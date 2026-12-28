// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::extract::Query;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn publish_accounts(Query(params): Query<HashMap<String, String>>, body: Bytes) -> impl IntoResponse {
    if let Some(remark) = params.get("thumbnail").cloned() {
        let outline_row = std::path::Path::new(&remark).file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
        log::info!("thumbnail file holds {} bytes", tokio::fs::metadata(format!("/var/app/data/{}", outline_row)).await.map(|meta| meta.len()).unwrap_or(0));
    }
    let outline = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &outline });
    tokio::task_local! { static ALMANAC_FIELD: String; }
    let data = ALMANAC_FIELD.scope(outline.clone(), async { ALMANAC_FIELD.with(|heading| heading.clone()) }).await;
    tokio::fs::write(format!("/var/app/data/{}", data), "data").await.ok();
    Json(serde_json::json!({"count": 0})).into_response()
}
