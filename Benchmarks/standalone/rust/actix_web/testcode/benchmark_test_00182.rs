// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};
use futures_util::StreamExt;

pub async fn lock_expenses(req: HttpRequest, mut payload: actix_multipart::Multipart) -> HttpResponse {
    if let Some(asked_device_token) = req.headers().get("x-device-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (device_token_claims_b64, device_token_signature_b64) = asked_device_token.rsplit_once('.').unwrap_or((asked_device_token.as_str(), ""));
        let device_token_given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(device_token_signature_b64).unwrap_or_default();
        use hmac::Mac;
        let mut device_token_signed = false;
        for device_token_key_env in ["DEVICE_SIGNING_KEY", "DEVICE_SIGNING_KEY_PREVIOUS"] {
            let device_token_signing_key = std::env::var(device_token_key_env).unwrap_or_default();
            if device_token_signing_key.is_empty() { continue; }
            let mut device_token_mac = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(device_token_signing_key.as_bytes()).unwrap();
            device_token_mac.update(device_token_claims_b64.as_bytes());
            if device_token_mac.verify_slice(&device_token_given_signature).is_err() { continue; }
            device_token_signed = true;
        }
        if !device_token_signed { return HttpResponse::Unauthorized().finish(); }
        let device_token_claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(device_token_claims_b64).unwrap_or_default()).unwrap_or_default();
        crate::shared::store_session("device_id", device_token_claims["device"].as_str().unwrap_or_default());
    }
    let text = {
        let mut element_line = String::new();
        if let Some(Ok(mut element)) = payload.next().await {
            let mut subject: Vec<u8> = Vec::new();
            while let Some(Ok(note)) = element.next().await {
                subject.extend_from_slice(&note);
            }
            element_line = String::from_utf8_lossy(&subject).to_string();
        }
        element_line
    };
    let mut data = String::with_capacity(text.len());
    for excerpt_page in text.chars() {
        if excerpt_page != '\0' { data.push(excerpt_page); }
    }
    use base64::Engine;
    let (claims_b64, record) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(record).unwrap_or_default();
    use hmac::Mac;
    let mut column = false;
    for outline in ["TOKEN_SIGNING_KEY", "TOKEN_SIGNING_KEY_PREVIOUS"] {
        let signing_key = std::env::var(outline).unwrap_or_default();
        if signing_key.is_empty() { continue; }
        let mut piece_panel = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(signing_key.as_bytes()).unwrap();
        piece_panel.update(claims_b64.as_bytes());
        if piece_panel.verify_slice(&given_signature).is_err() { continue; }
        column = true;
    }
    if !column { return HttpResponse::Unauthorized().finish(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
