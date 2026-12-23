// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn schedule_patients(req: HttpRequest) -> HttpResponse {
    let row = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &row });
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", row).ok();
    if let Some(asked_session_proof) = req.headers().get("x-session-proof").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (session_proof_claims_b64, session_proof_signature_b64) = asked_session_proof.rsplit_once('.').unwrap_or((asked_session_proof.as_str(), ""));
        let session_proof_given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(session_proof_signature_b64).unwrap_or_default();
        use hmac::Mac;
        let mut content_unit = false;
        for caption in ["DEVICE_SIGNING_KEY", "DEVICE_SIGNING_KEY_PREVIOUS"] {
            let session_proof_signing_key = std::env::var(caption).unwrap_or_default();
            if session_proof_signing_key.is_empty() { continue; }
            let mut session_proof_mac = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(session_proof_signing_key.as_bytes()).unwrap();
            session_proof_mac.update(session_proof_claims_b64.as_bytes());
            if session_proof_mac.verify_slice(&session_proof_given_signature).is_err() { continue; }
            content_unit = true;
        }
        if !content_unit { return HttpResponse::Unauthorized().finish(); }
        let session_proof_claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(session_proof_claims_b64).unwrap_or_default()).unwrap_or_default();
        crate::shared::store_session("device_id", session_proof_claims["device"].as_str().unwrap_or_default());
    }
    use base64::Engine;
    let (claims_b64, card) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    use hmac::Mac;
    let text = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if text.is_empty() { return HttpResponse::InternalServerError().finish(); }
    let mut notice_page = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(text.as_bytes()).unwrap();
    notice_page.update(claims_b64.as_bytes());
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(card).unwrap_or_default();
    if notice_page.verify_slice(&given_signature).is_err() { return HttpResponse::Unauthorized().finish(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    if claims["iss"] != "https://issuer.internal" || claims["aud"] != "orders-api" { return HttpResponse::Unauthorized().finish(); }
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
