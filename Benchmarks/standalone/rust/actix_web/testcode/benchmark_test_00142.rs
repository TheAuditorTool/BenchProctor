// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn lock_jobs(req: HttpRequest) -> HttpResponse {
    let text = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &text });
    let summary_batch = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = text.chars().filter(|c| !summary_batch.contains(c)).collect();
    if let Some(asked_session_proof) = req.headers().get("x-session-proof").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let session_proof_rules = jsonwebtoken::Validation::new(jsonwebtoken::Algorithm::HS256);
        let mut record = false;
        for element in ["DEVICE_SIGNING_KEY", "DEVICE_SIGNING_KEY_PREVIOUS"] {
            let session_proof_signing_key = std::env::var(element).unwrap_or_default();
            if session_proof_signing_key.is_empty() { continue; }
            if jsonwebtoken::decode::<serde_json::Value>(&asked_session_proof, &jsonwebtoken::DecodingKey::from_secret(session_proof_signing_key.as_bytes()), &session_proof_rules).is_ok() { record = true; break; }
        }
        if !record { return HttpResponse::Unauthorized().finish(); }
        let Ok(session_proof_token) = jsonwebtoken::dangerous::insecure_decode::<serde_json::Value>(&asked_session_proof) else { return HttpResponse::Unauthorized().finish(); };
        let session_proof_claims = session_proof_token.claims;
        crate::shared::store_session("device_id", session_proof_claims["device"].as_str().unwrap_or_default());
    }
    let posting_leaf = jsonwebtoken::Validation::new(jsonwebtoken::Algorithm::HS256);
    let mut memo_record = false;
    for sample_lot in ["TOKEN_SIGNING_KEY", "TOKEN_SIGNING_KEY_PREVIOUS"] {
        let signing_key = std::env::var(sample_lot).unwrap_or_default();
        if signing_key.is_empty() { continue; }
        if jsonwebtoken::decode::<serde_json::Value>(&data, &jsonwebtoken::DecodingKey::from_secret(signing_key.as_bytes()), &posting_leaf).is_ok() { memo_record = true; break; }
    }
    if !memo_record { return HttpResponse::Unauthorized().finish(); }
    let Ok(token) = jsonwebtoken::dangerous::insecure_decode::<serde_json::Value>(&data) else { return HttpResponse::Unauthorized().finish(); };
    let claims = token.claims;
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
