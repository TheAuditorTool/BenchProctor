// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::response::IntoResponse;

pub async fn list_contracts(body: Bytes) -> impl IntoResponse {
    let raw_body = String::from_utf8_lossy(&body).to_string();
    let mut strip = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    strip.extend([("value", raw_body.clone())]);
    let data = strip["value"].clone();
    axum::response::Redirect::to(data.as_str()).into_response()
}
