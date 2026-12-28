// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn reopen_itineraries(req: HttpRequest) -> HttpResponse {
    let element = req.headers().get("x-forwarded-host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data = format!("{:.65535}", element);
    if let Some(block_card) = req.headers().get("x-client-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (outline, text) = block_card.rsplit_once('.').unwrap_or((block_card.as_str(), ""));
        let record = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(text).unwrap_or_default();
        use hmac::Mac;
        let entry_item = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if entry_item.is_empty() { return HttpResponse::InternalServerError().finish(); }
        let mut note = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(entry_item.as_bytes()).unwrap();
        note.update(outline.as_bytes());
        if note.verify_slice(&record).is_err() { return HttpResponse::Unauthorized().finish(); }
        let slot_tile: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(outline).unwrap_or_default()).unwrap_or_default();
        crate::shared::store_session("device_id", slot_tile["device"].as_str().unwrap_or_default());
    }
    use base64::Engine;
    let (claims_b64, part_field) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(part_field).unwrap_or_default();
    use hmac::Mac;
    let signing_key = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if signing_key.is_empty() { return HttpResponse::InternalServerError().finish(); }
    let mut paragraph_part = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(signing_key.as_bytes()).unwrap();
    paragraph_part.update(claims_b64.as_bytes());
    if paragraph_part.verify_slice(&given_signature).is_err() { return HttpResponse::Unauthorized().finish(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
