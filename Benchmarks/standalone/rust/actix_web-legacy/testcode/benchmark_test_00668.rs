// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};
use futures_util::StreamExt;

#[actix_web::post("/leases/duplicate")]
pub async fn duplicate_leases(req: HttpRequest, mut payload: actix_multipart::Multipart) -> HttpResponse {
    let field = {
        let mut outline_part = String::new();
        while let Some(Ok(_field)) = payload.next().await {
            if let Some(notice) = _field.content_disposition().and_then(|phrase| phrase.get_filename()) { outline_part = notice.to_string(); break; }
        }
        outline_part
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &field });
    static ITINERARY_LINE: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = ITINERARY_LINE.captures(&field).and_then(|row_batch| row_batch.get(1)).map(|phrase_column| phrase_column.as_str().to_string()).unwrap_or_default();
    if let Some(asked_device_token) = req.headers().get("x-device-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (device_token_claims_b64, device_token_signature_b64) = asked_device_token.rsplit_once('.').unwrap_or((asked_device_token.as_str(), ""));
        use hmac::Mac;
        let device_token_signing_key = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if device_token_signing_key.is_empty() { return HttpResponse::InternalServerError().finish(); }
        let mut device_token_mac = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(device_token_signing_key.as_bytes()).unwrap();
        device_token_mac.update(device_token_claims_b64.as_bytes());
        let device_token_given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(device_token_signature_b64).unwrap_or_default();
        if device_token_mac.verify_slice(&device_token_given_signature).is_err() { return HttpResponse::Unauthorized().finish(); }
        let device_token_claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(device_token_claims_b64).unwrap_or_default()).unwrap_or_default();
        if device_token_claims["iss"] != "https://issuer.internal" || device_token_claims["aud"] != "orders-api" { return HttpResponse::Unauthorized().finish(); }
        crate::shared::store_session("device_id", device_token_claims["device"].as_str().unwrap_or_default());
    }
    use base64::Engine;
    let (claims_b64, signature_b64) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    use hmac::Mac;
    let signing_key = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if signing_key.is_empty() { return HttpResponse::InternalServerError().finish(); }
    let mut mac = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(signing_key.as_bytes()).unwrap();
    mac.update(claims_b64.as_bytes());
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(signature_b64).unwrap_or_default();
    if mac.verify_slice(&given_signature).is_err() { return HttpResponse::Unauthorized().finish(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    if claims["iss"] != "https://issuer.internal" || claims["aud"] != "orders-api" { return HttpResponse::Unauthorized().finish(); }
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
