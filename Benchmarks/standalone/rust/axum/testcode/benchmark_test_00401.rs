// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn transfer_returns(body: Bytes) -> impl IntoResponse {
    let detail = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data: String = detail.chars().take(1_048_576).collect();
    use base64::Engine;
    let (claims_b64, segment_sheet) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    use hmac::Mac;
    let item = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if item.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let mut column = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(item.as_bytes()).unwrap();
    column.update(claims_b64.as_bytes());
    if column.verify_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(segment_sheet).unwrap_or_default()).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    Json(serde_json::json!({"count": 0})).into_response()
}
