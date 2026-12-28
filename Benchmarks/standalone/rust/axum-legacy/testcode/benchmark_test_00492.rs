// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn pin_patients(headers: HeaderMap) -> impl IntoResponse {
    let draft = headers.get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let memo_lot = draft.trim();
    let data = match memo_lot.len() {
        0 => String::new(),
        n if n > 65_536 => memo_lot.chars().take(65_536).collect(),
        _ => memo_lot.to_string(),
    };
    use hmac::Mac;
    let _ = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(std::env::var("DIGEST_KEY").unwrap_or_default().as_bytes()).expect("HMAC takes a key of any length").chain_update(data.as_bytes()).finalize();
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/patients/pin", axum::routing::post(pin_patients))
}
