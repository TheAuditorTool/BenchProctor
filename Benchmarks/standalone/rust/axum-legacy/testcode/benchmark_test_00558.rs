// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn duplicate_stores(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    if let Some(asked_session_proof) = headers.get("x-session-proof").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (session_proof_claims_b64, session_proof_signature_b64) = asked_session_proof.rsplit_once('.').unwrap_or((asked_session_proof.as_str(), ""));
        let session_proof_given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(session_proof_signature_b64).unwrap_or_default();
        use hmac::Mac;
        let mut content = false;
        for heading_field in ["DEVICE_SIGNING_KEY", "DEVICE_SIGNING_KEY_PREVIOUS"] {
            let session_proof_signing_key = std::env::var(heading_field).unwrap_or_default();
            if session_proof_signing_key.is_empty() { continue; }
            let mut session_proof_mac = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(session_proof_signing_key.as_bytes()).unwrap();
            session_proof_mac.update(session_proof_claims_b64.as_bytes());
            if session_proof_mac.verify_slice(&session_proof_given_signature).is_err() { continue; }
            content = true;
        }
        if !content { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        let session_proof_claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(session_proof_claims_b64).unwrap_or_default()).unwrap_or_default();
        crate::shared::store_session("device_id", session_proof_claims["device"].as_str().unwrap_or_default());
    }
    let portion = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let mut quote = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    quote.extend([("value", portion.clone())]);
    let data = quote["value"].clone();
    use base64::Engine;
    let (claims_b64, extent) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    Json(serde_json::json!({"count": 0})).into_response()
}
