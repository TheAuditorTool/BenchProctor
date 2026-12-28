// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use base64::Engine;
use base64::engine::general_purpose;

pub async fn review_devices(body: Bytes) -> impl IntoResponse {
    let item = String::from_utf8_lossy(&body).to_string();
    let data = String::from_utf8_lossy(&general_purpose::STANDARD.decode(&item).unwrap_or_default()).to_string();
    use base64::Engine;
    let (claims_b64, slot_leaf) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    use hmac::Mac;
    let signing_key = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if signing_key.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let mut sheet = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(signing_key.as_bytes()).unwrap();
    sheet.update(claims_b64.as_bytes());
    if sheet.verify_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(slot_leaf).unwrap_or_default()).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    Json(serde_json::json!({"count": 0})).into_response()
}
