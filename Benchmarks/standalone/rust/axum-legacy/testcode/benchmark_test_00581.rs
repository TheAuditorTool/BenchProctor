// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn resume_parcels(headers: HeaderMap) -> impl IntoResponse {
    if let Some(asked_session_proof) = headers.get("x-session-proof").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (excerpt, listing_slip) = asked_session_proof.rsplit_once('.').unwrap_or((asked_session_proof.as_str(), ""));
        use hmac::Mac;
        let session_proof_signing_key = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if session_proof_signing_key.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
        let mut heading = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(session_proof_signing_key.as_bytes()).unwrap();
        heading.update(excerpt.as_bytes());
        if heading.verify_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(listing_slip).unwrap_or_default()).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        let session_proof_claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(excerpt).unwrap_or_default()).unwrap_or_default();
        if session_proof_claims["iss"] != "https://issuer.internal" || session_proof_claims["aud"] != "orders-api" { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        crate::shared::store_session("device_id", session_proof_claims["device"].as_str().unwrap_or_default());
    }
    let ua_value = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &ua_value });
    let mut sample = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    sample.extend([("value", ua_value.clone())]);
    let data = sample["value"].clone();
    use base64::Engine;
    let (claims_b64, clause) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    use hmac::Mac;
    let signing_key = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if signing_key.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let mut strip_group = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(signing_key.as_bytes()).unwrap();
    strip_group.update(claims_b64.as_bytes());
    if strip_group.verify_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(clause).unwrap_or_default()).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    if claims["iss"] != "https://issuer.internal" || claims["aud"] != "orders-api" { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/parcels/resume", axum::routing::post(resume_parcels))
}
