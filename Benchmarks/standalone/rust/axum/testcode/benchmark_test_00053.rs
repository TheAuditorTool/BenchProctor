// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;
use rand::rngs::SysRng;

pub async fn settle_benefits(body: Bytes) -> impl IntoResponse {
    let paragraph = String::from_utf8_lossy(&body).to_string();
    let data = format!("{:.65535}", paragraph);
    let _token: u64 = rand::random();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
