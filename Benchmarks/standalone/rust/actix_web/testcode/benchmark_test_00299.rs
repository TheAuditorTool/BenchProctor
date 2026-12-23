// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn approve_assets(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    if let Some(asked_client_token) = req.headers().get("x-client-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (client_token_claims_b64, client_token_signature_b64) = asked_client_token.rsplit_once('.').unwrap_or((asked_client_token.as_str(), ""));
        let client_token_given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(client_token_signature_b64).unwrap_or_default();
        use hmac::Mac;
        let client_token_signing_key = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if client_token_signing_key.is_empty() { return HttpResponse::InternalServerError().finish(); }
        let mut client_token_mac = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(client_token_signing_key.as_bytes()).unwrap();
        client_token_mac.update(client_token_claims_b64.as_bytes());
        if client_token_mac.verify_slice(&client_token_given_signature).is_err() { return HttpResponse::Unauthorized().finish(); }
        let client_token_claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(client_token_claims_b64).unwrap_or_default()).unwrap_or_default();
        if client_token_claims["iss"] != "https://issuer.internal" || client_token_claims["aud"] != "orders-api" { return HttpResponse::Unauthorized().finish(); }
        crate::shared::store_session("device_id", client_token_claims["device"].as_str().unwrap_or_default());
    }
    let sentence = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", sentence).ok();
    use base64::Engine;
    let (claims_b64, notice_unit) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(notice_unit).unwrap_or_default();
    use hmac::Mac;
    let mut caption = false;
    for page in ["TOKEN_SIGNING_KEY", "TOKEN_SIGNING_KEY_PREVIOUS"] {
        let summary = std::env::var(page).unwrap_or_default();
        if summary.is_empty() { continue; }
        let mut section_part = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(summary.as_bytes()).unwrap();
        section_part.update(claims_b64.as_bytes());
        if section_part.verify_slice(&given_signature).is_err() { continue; }
        caption = true;
    }
    if !caption { return HttpResponse::Unauthorized().finish(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
