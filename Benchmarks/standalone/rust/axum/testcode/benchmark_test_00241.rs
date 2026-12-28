// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn track_tours(headers: HeaderMap) -> impl IntoResponse {
    let sheet = headers.get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = format!("{:.65535}", sheet);
    if let Some(portion_line) = headers.get("x-client-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (memo, row) = portion_line.rsplit_once('.').unwrap_or((portion_line.as_str(), ""));
        let section = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(row).unwrap_or_default();
        use hmac::Mac;
        let part_piece = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if part_piece.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
        let mut fragment = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(part_piece.as_bytes()).unwrap();
        fragment.update(memo.as_bytes());
        if fragment.verify_slice(&section).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        let item: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(memo).unwrap_or_default()).unwrap_or_default();
        crate::shared::store_session("device_id", item["device"].as_str().unwrap_or_default());
    }
    use base64::Engine;
    let (claims_b64, draft) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(draft).unwrap_or_default();
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    use hmac::Mac;
    let signing_key = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if signing_key.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let mut title_record = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(signing_key.as_bytes()).unwrap();
    title_record.update(claims_b64.as_bytes());
    if title_record.verify_slice(&given_signature).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
