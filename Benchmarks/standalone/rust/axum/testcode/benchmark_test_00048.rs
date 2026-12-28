// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn rank_seasons(body: Bytes) -> impl IntoResponse {
    let subject = String::from_utf8_lossy(&body).to_string();
    tokio::task_local! { static PRIMER_BLOCK: String; }
    let data = PRIMER_BLOCK.scope(subject.clone(), async { PRIMER_BLOCK.with(|summary_lot| summary_lot.clone()) }).await;
    let quote = data.parse::<f64>().unwrap_or(0.0).to_string();
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_note".to_string(), quote.clone());
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
