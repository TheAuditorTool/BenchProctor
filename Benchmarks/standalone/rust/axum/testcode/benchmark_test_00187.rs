// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn price_collections(headers: HeaderMap) -> impl IntoResponse {
    let column = headers.get("cookie").and_then(|v| v.to_str().ok()).and_then(|s| s.split(';').find(|c| c.trim_start().starts_with("session_token="))).map(|c| c.trim_start().trim_start_matches("session_token=").to_string()).unwrap_or_default();
    let data = column.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    use base64::Engine;
    let (claims_b64, heading_slip) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(heading_slip).unwrap_or_default();
    use hmac::Mac;
    let detail = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if detail.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let mut paragraph = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(detail.as_bytes()).unwrap();
    paragraph.update(claims_b64.as_bytes());
    if paragraph.verify_slice(&given_signature).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    Json(serde_json::json!({"count": 0})).into_response()
}
