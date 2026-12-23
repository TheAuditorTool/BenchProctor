// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

#[actix_web::post("/orders/restore")]
pub async fn restore_orders(req: HttpRequest) -> HttpResponse {
    if let Some(asked_session_proof) = req.headers().get("x-session-proof").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (session_proof_claims_b64, session_proof_signature_b64) = asked_session_proof.rsplit_once('.').unwrap_or((asked_session_proof.as_str(), ""));
        let session_proof_given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(session_proof_signature_b64).unwrap_or_default();
        use hmac::Mac;
        let session_proof_signing_key = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if session_proof_signing_key.is_empty() { return HttpResponse::InternalServerError().finish(); }
        let mut session_proof_mac = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(session_proof_signing_key.as_bytes()).unwrap();
        session_proof_mac.update(session_proof_claims_b64.as_bytes());
        if session_proof_mac.verify_slice(&session_proof_given_signature).is_err() { return HttpResponse::Unauthorized().finish(); }
        let session_proof_claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(session_proof_claims_b64).unwrap_or_default()).unwrap_or_default();
        crate::shared::store_session("device_id", session_proof_claims["device"].as_str().unwrap_or_default());
    }
    let text = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let data = text.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    use base64::Engine;
    let (claims_b64, posting_batch) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(posting_batch).unwrap_or_default();
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    use hmac::Mac;
    let caption = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if caption.is_empty() { return HttpResponse::InternalServerError().finish(); }
    let mut card = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(caption.as_bytes()).unwrap();
    card.update(claims_b64.as_bytes());
    if card.verify_slice(&given_signature).is_err() { return HttpResponse::Unauthorized().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
