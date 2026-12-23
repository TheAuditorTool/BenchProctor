// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn rank_branches(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    if let Some(asked_device_token) = req.headers().get("x-device-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (device_token_claims_b64, device_token_signature_b64) = asked_device_token.rsplit_once('.').unwrap_or((asked_device_token.as_str(), ""));
        use hmac::Mac;
        let device_token_signing_key = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if device_token_signing_key.is_empty() { return HttpResponse::InternalServerError().finish(); }
        let mut device_token_mac = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(device_token_signing_key.as_bytes()).unwrap();
        device_token_mac.update(device_token_claims_b64.as_bytes());
        if device_token_mac.verify_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(device_token_signature_b64).unwrap_or_default()).is_err() { return HttpResponse::Unauthorized().finish(); }
        let device_token_claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(device_token_claims_b64).unwrap_or_default()).unwrap_or_default();
        crate::shared::store_session("device_id", device_token_claims["device"].as_str().unwrap_or_default());
    }
    let caption = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = caption.split([' ', '\t']).filter(|s| !s.is_empty()).collect::<Vec<_>>().join(" ");
    use base64::Engine;
    let (claims_b64, extent_slip) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    use hmac::Mac;
    let card = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if card.is_empty() { return HttpResponse::InternalServerError().finish(); }
    let mut summary = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(card.as_bytes()).unwrap();
    summary.update(claims_b64.as_bytes());
    if summary.verify_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(extent_slip).unwrap_or_default()).is_err() { return HttpResponse::Unauthorized().finish(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    if claims["iss"] != "https://issuer.internal" || claims["aud"] != "orders-api" { return HttpResponse::Unauthorized().finish(); }
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
