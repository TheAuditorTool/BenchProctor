// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn lock_refunds(req: HttpRequest) -> HttpResponse {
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
    let sentence = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let data = sentence.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    use base64::Engine;
    let (claims_b64, heading_page) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(heading_page).unwrap_or_default();
    use hmac::Mac;
    let mut text = false;
    for row in ["TOKEN_SIGNING_KEY", "TOKEN_SIGNING_KEY_PREVIOUS"] {
        let page = std::env::var(row).unwrap_or_default();
        if page.is_empty() { continue; }
        let mut quote_piece = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(page.as_bytes()).unwrap();
        quote_piece.update(claims_b64.as_bytes());
        if quote_piece.verify_slice(&given_signature).is_err() { continue; }
        text = true;
    }
    if !text { return HttpResponse::Unauthorized().finish(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/refunds/lock", actix_web::web::post().to(lock_refunds));
}
