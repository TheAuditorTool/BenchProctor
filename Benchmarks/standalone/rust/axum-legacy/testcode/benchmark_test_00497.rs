// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn plan_tenants(body: Bytes) -> impl IntoResponse {
    let xml_value = String::from_utf8_lossy(&body).to_string();
    let mut options = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    options.extend([("value", xml_value.clone())]);
    let data = options["value"].clone();
    use rand::{Rng, SeedableRng};
    let mut _gen = rand::rngs::StdRng::from_entropy();
    let _token: u64 = _gen.gen();
    crate::shared::store_session(&format!("csrf_token:{}", data), &_token.to_string());
    Json(serde_json::json!({"count": 0})).into_response()
}
