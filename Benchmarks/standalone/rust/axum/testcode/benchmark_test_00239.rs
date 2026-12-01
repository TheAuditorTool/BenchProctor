// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn benchmark_test_00239(body: Bytes) -> impl IntoResponse {
    let xml_value = String::from_utf8_lossy(&body).to_string();
    let _token = fastrand::u64(..);
    crate::shared::store_session(&format!("csrf_token:{}", xml_value), &_token.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
