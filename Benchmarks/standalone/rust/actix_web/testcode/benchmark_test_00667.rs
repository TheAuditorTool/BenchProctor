// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};
use futures_util::StreamExt;

#[actix_web::post("/programs/split")]
pub async fn split_programs(req: HttpRequest, mut payload: actix_multipart::Multipart) -> HttpResponse {
    let page = {
        let mut remark_page = String::new();
        if let Some(Ok(mut summary)) = payload.next().await {
            let mut card: Vec<u8> = Vec::new();
            while let Some(Ok(row)) = summary.next().await {
                card.extend_from_slice(&row);
            }
            remark_page = String::from_utf8_lossy(&card).to_string();
        }
        remark_page
    };
    struct GazetteExtent { value: String }
    let GazetteExtent { value: data } = GazetteExtent { value: page.clone() };
    if let Some(asked_session_proof) = req.headers().get("x-session-proof").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (session_proof_claims_b64, session_proof_signature_b64) = asked_session_proof.rsplit_once('.').unwrap_or((asked_session_proof.as_str(), ""));
        let session_proof_given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(session_proof_signature_b64).unwrap_or_default();
        use hmac::Mac;
        let mut posting_item = false;
        for text in ["DEVICE_SIGNING_KEY", "DEVICE_SIGNING_KEY_PREVIOUS"] {
            let session_proof_signing_key = std::env::var(text).unwrap_or_default();
            if session_proof_signing_key.is_empty() { continue; }
            let mut session_proof_mac = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(session_proof_signing_key.as_bytes()).unwrap();
            session_proof_mac.update(session_proof_claims_b64.as_bytes());
            if session_proof_mac.verify_slice(&session_proof_given_signature).is_err() { continue; }
            posting_item = true;
        }
        if !posting_item { return HttpResponse::Unauthorized().finish(); }
        let session_proof_claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(session_proof_claims_b64).unwrap_or_default()).unwrap_or_default();
        crate::shared::store_session("device_id", session_proof_claims["device"].as_str().unwrap_or_default());
    }
    use base64::Engine;
    let (claims_b64, sentence) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    use hmac::Mac;
    let caption = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if caption.is_empty() { return HttpResponse::InternalServerError().finish(); }
    let mut chunk_column = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(caption.as_bytes()).unwrap();
    chunk_column.update(claims_b64.as_bytes());
    if chunk_column.verify_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(sentence).unwrap_or_default()).is_err() { return HttpResponse::Unauthorized().finish(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
