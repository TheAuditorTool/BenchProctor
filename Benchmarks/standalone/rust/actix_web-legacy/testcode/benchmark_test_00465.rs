// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn tally_partners(req: HttpRequest) -> HttpResponse {
    let forwarded_ip = req.headers().get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &forwarded_ip });
    let invisible = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = forwarded_ip.chars().filter(|c| !invisible.contains(c)).collect();
    if let Some(heading) = req.headers().get("x-client-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (passage_part, note) = heading.rsplit_once('.').unwrap_or((heading.as_str(), ""));
        let tile = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(note).unwrap_or_default();
        use hmac::Mac;
        let strip = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if strip.is_empty() { return HttpResponse::InternalServerError().finish(); }
        let mut posting_panel = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(strip.as_bytes()).unwrap();
        posting_panel.update(passage_part.as_bytes());
        if posting_panel.verify_slice(&tile).is_err() { return HttpResponse::Unauthorized().finish(); }
        let cell: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(passage_part).unwrap_or_default()).unwrap_or_default();
        crate::shared::store_session("device_id", cell["device"].as_str().unwrap_or_default());
    }
    use base64::Engine;
    let (claims_b64, signature_b64) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(signature_b64).unwrap_or_default();
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    use hmac::Mac;
    let signing_key = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if signing_key.is_empty() { return HttpResponse::InternalServerError().finish(); }
    let mut mac = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(signing_key.as_bytes()).unwrap();
    mac.update(claims_b64.as_bytes());
    if mac.verify_slice(&given_signature).is_err() { return HttpResponse::Unauthorized().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
