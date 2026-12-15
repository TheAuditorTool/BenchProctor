// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn cancel_bids(body: Bytes) -> impl IntoResponse {
    let xml_value = String::from_utf8_lossy(&body).to_string();
    let mut data = String::with_capacity(xml_value.len());
    for ch in xml_value.chars() {
        if ch != '\0' { data.push(ch); }
    }
    use rand::Rng;
    let mut _gen: rand::rngs::StdRng = rand::make_rng();
    let _token = _gen.next_u64();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
