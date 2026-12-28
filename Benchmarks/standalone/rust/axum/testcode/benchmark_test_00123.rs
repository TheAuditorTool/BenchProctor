// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn create_units(headers: HeaderMap) -> impl IntoResponse {
    let column = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = column.replace("\t", " ");
    use rand::Rng;
    let mut record_page = rand::make_rng::<rand::rngs::StdRng>();
    let _token = record_page.next_u64();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
