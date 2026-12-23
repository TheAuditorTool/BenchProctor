// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reconcile_payments(body: Bytes) -> impl IntoResponse {
    let element = String::from_utf8_lossy(&body).to_string();
    let data = match element.chars().next() { Some(_) => element.clone(), None => "default".to_string() };
    let mut content_extent = fastrand::Rng::new();
    let _token = content_extent.u64(..);
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
