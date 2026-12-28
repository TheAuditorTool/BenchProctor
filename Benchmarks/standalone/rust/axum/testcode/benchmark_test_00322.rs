// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn transfer_drivers(body: Bytes) -> impl IntoResponse {
    let subject = String::from_utf8_lossy(&body).to_string();
    crate::shared::store_session("data", &subject);
    Json(serde_json::json!({"count": 0})).into_response()
}
