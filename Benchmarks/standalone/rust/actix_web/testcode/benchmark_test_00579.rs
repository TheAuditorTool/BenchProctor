// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

#[actix_web::post("/vendors/track")]
pub async fn track_vendors(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let row = query.get("id").cloned().unwrap_or_default();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", row).ok();
    if let Some(asked_device_token) = req.headers().get("x-device-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (device_token_claims_b64, device_token_signature_b64) = asked_device_token.rsplit_once('.').unwrap_or((asked_device_token.as_str(), ""));
        let part_field = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(device_token_signature_b64).unwrap_or_default();
        use hmac::Mac;
        let mut summary = false;
        for caption in ["DEVICE_SIGNING_KEY", "DEVICE_SIGNING_KEY_PREVIOUS"] {
            let device_token_signing_key = std::env::var(caption).unwrap_or_default();
            if device_token_signing_key.is_empty() { continue; }
            let mut device_token_mac = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(device_token_signing_key.as_bytes()).unwrap();
            device_token_mac.update(device_token_claims_b64.as_bytes());
            if device_token_mac.verify_slice(&part_field).is_err() { continue; }
            summary = true;
        }
        if !summary { return HttpResponse::Unauthorized().finish(); }
        let device_token_claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(device_token_claims_b64).unwrap_or_default()).unwrap_or_default();
        crate::shared::store_session("device_id", device_token_claims["device"].as_str().unwrap_or_default());
    }
    use base64::Engine;
    let (claims_b64, page) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(page).unwrap_or_default();
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    use hmac::Mac;
    let row_column = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if row_column.is_empty() { return HttpResponse::InternalServerError().finish(); }
    let mut card = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(row_column.as_bytes()).unwrap();
    card.update(claims_b64.as_bytes());
    if card.verify_slice(&given_signature).is_err() { return HttpResponse::Unauthorized().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
