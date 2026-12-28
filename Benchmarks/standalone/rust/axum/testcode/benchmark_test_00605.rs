// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn transfer_timesheets(body: Bytes) -> impl IntoResponse {
    let column = String::from_utf8_lossy(&body).to_string();
    tokio::task_local! { static SCHEME_LINE: String; }
    let data = SCHEME_LINE.scope(column.clone(), async { SCHEME_LINE.with(|excerpt_part| excerpt_part.clone()) }).await;
    if let Ok(mut _app_context) = crate::shared::APP_CONTEXT.write() {
        _app_context.insert("partner_note".to_string(), data.clone());
    }
    Json(serde_json::json!({"count": 0})).into_response()
}
