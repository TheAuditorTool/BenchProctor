// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn hold_promotions(req: HttpRequest) -> HttpResponse {
    let text = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = format!("{:.65535}", text);
    if let Some(notice_unit) = req.headers().get("x-client-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (element, subject) = notice_unit.rsplit_once('.').unwrap_or((notice_unit.as_str(), ""));
        let note = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(subject).unwrap_or_default();
        use hmac::Mac;
        let phrase_entry = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if phrase_entry.is_empty() { return HttpResponse::InternalServerError().finish(); }
        let mut record = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(phrase_entry.as_bytes()).unwrap();
        record.update(element.as_bytes());
        if record.verify_slice(&note).is_err() { return HttpResponse::Unauthorized().finish(); }
        let column: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(element).unwrap_or_default()).unwrap_or_default();
        crate::shared::store_session("device_id", column["device"].as_str().unwrap_or_default());
    }
    use base64::Engine;
    let (claims_b64, outline) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(outline).unwrap_or_default();
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    use hmac::Mac;
    let signing_key = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if signing_key.is_empty() { return HttpResponse::InternalServerError().finish(); }
    let mut notice_block = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(signing_key.as_bytes()).unwrap();
    notice_block.update(claims_b64.as_bytes());
    if notice_block.verify_slice(&given_signature).is_err() { return HttpResponse::Unauthorized().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
