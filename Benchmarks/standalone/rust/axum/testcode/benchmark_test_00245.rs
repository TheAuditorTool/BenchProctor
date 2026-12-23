// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn batch_pledges(headers: HeaderMap) -> impl IntoResponse {
    let memo = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &memo });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", memo).ok();
    if let Some(asked_session_proof) = headers.get("x-session-proof").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (session_proof_claims_b64, session_proof_signature_b64) = asked_session_proof.rsplit_once('.').unwrap_or((asked_session_proof.as_str(), ""));
        let session_proof_given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(session_proof_signature_b64).unwrap_or_default();
        use hmac::Mac;
        let mut excerpt_tile = false;
        for piece in ["DEVICE_SIGNING_KEY", "DEVICE_SIGNING_KEY_PREVIOUS"] {
            let session_proof_signing_key = std::env::var(piece).unwrap_or_default();
            if session_proof_signing_key.is_empty() { continue; }
            let mut session_proof_mac = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(session_proof_signing_key.as_bytes()).unwrap();
            session_proof_mac.update(session_proof_claims_b64.as_bytes());
            if session_proof_mac.verify_slice(&session_proof_given_signature).is_err() { continue; }
            excerpt_tile = true;
        }
        if !excerpt_tile { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        let session_proof_claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(session_proof_claims_b64).unwrap_or_default()).unwrap_or_default();
        crate::shared::store_session("device_id", session_proof_claims["device"].as_str().unwrap_or_default());
    }
    use base64::Engine;
    let (claims_b64, column) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(column).unwrap_or_default();
    use hmac::Mac;
    let mut paragraph = false;
    for summary_slip in ["TOKEN_SIGNING_KEY", "TOKEN_SIGNING_KEY_PREVIOUS"] {
        let draft = std::env::var(summary_slip).unwrap_or_default();
        if draft.is_empty() { continue; }
        let mut detail = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(draft.as_bytes()).unwrap();
        detail.update(claims_b64.as_bytes());
        if detail.verify_slice(&given_signature).is_err() { continue; }
        paragraph = true;
    }
    if !paragraph { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    Json(serde_json::json!({"count": 0})).into_response()
}
