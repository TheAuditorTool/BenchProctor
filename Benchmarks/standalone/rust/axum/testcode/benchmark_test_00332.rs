// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn activate_guests(body: Bytes) -> impl IntoResponse {
    let outline = String::from_utf8_lossy(&body).to_string();
    fn compose_lot(value: String) -> String { value.trim().to_string() }
    let data = compose_lot(outline.clone());
    use rand::Rng;
    let mut block_extent = rand::make_rng::<rand::rngs::StdRng>();
    let _token = block_extent.next_u64();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
