// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn assign_vendors(req: HttpRequest) -> HttpResponse {
    let element = req.headers().get("accept").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    tokio::task_local! { static PALETTE_STACK: String; }
    let data = PALETTE_STACK.scope(element.clone(), async { PALETTE_STACK.with(|value| value.clone()) }).await;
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
        if device_token_claims["iss"] != "https://issuer.internal" || device_token_claims["aud"] != "orders-api" { return HttpResponse::Unauthorized().finish(); }
        crate::shared::store_session("device_id", device_token_claims["device"].as_str().unwrap_or_default());
    }
    use base64::Engine;
    let (claims_b64, note_field) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(note_field).unwrap_or_default();
    use hmac::Mac;
    let mut text = false;
    for record in ["TOKEN_SIGNING_KEY", "TOKEN_SIGNING_KEY_PREVIOUS"] {
        let signing_key = std::env::var(record).unwrap_or_default();
        if signing_key.is_empty() { continue; }
        let mut subject = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(signing_key.as_bytes()).unwrap();
        subject.update(claims_b64.as_bytes());
        if subject.verify_slice(&given_signature).is_err() { continue; }
        text = true;
    }
    if !text { return HttpResponse::Unauthorized().finish(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/vendors/assign", actix_web::web::post().to(assign_vendors));
}
