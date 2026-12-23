// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn create_addresses(req: HttpRequest) -> HttpResponse {
    let forwarded_ip = req.headers().get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &forwarded_ip });
    let invisible = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = forwarded_ip.chars().filter(|c| !invisible.contains(c)).collect();
    if let Some(strip) = req.headers().get("x-client-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (fragment_line, tile) = strip.rsplit_once('.').unwrap_or((strip.as_str(), ""));
        let note = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(tile).unwrap_or_default();
        use hmac::Mac;
        let section = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if section.is_empty() { return HttpResponse::InternalServerError().finish(); }
        let mut quote_part = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(section.as_bytes()).unwrap();
        quote_part.update(fragment_line.as_bytes());
        if quote_part.verify_slice(&note).is_err() { return HttpResponse::Unauthorized().finish(); }
        let cell: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(fragment_line).unwrap_or_default()).unwrap_or_default();
        crate::shared::store_session("device_id", cell["device"].as_str().unwrap_or_default());
    }
    use base64::Engine;
    let (claims_b64, signature_b64) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(signature_b64).unwrap_or_default();
    use hmac::Mac;
    let signing_key = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if signing_key.is_empty() { return HttpResponse::InternalServerError().finish(); }
    let mut mac = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(signing_key.as_bytes()).unwrap();
    mac.update(claims_b64.as_bytes());
    if mac.verify_slice(&given_signature).is_err() { return HttpResponse::Unauthorized().finish(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    if claims["iss"] != "https://issuer.internal" || claims["aud"] != "orders-api" { return HttpResponse::Unauthorized().finish(); }
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/addresses/create", actix_web::web::post().to(create_addresses));
}
