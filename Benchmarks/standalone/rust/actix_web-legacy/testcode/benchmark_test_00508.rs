// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};
use futures_util::StreamExt;

pub async fn approve_portfolios(req: HttpRequest, mut payload: actix_multipart::Multipart) -> HttpResponse {
    if let Some(asked_client_token) = req.headers().get("x-client-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (client_token_claims_b64, client_token_signature_b64) = asked_client_token.rsplit_once('.').unwrap_or((asked_client_token.as_str(), ""));
        use hmac::Mac;
        let client_token_signing_key = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if client_token_signing_key.is_empty() { return HttpResponse::InternalServerError().finish(); }
        let mut client_token_mac = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(client_token_signing_key.as_bytes()).unwrap();
        client_token_mac.update(client_token_claims_b64.as_bytes());
        let client_token_given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(client_token_signature_b64).unwrap_or_default();
        if client_token_mac.verify_slice(&client_token_given_signature).is_err() { return HttpResponse::Unauthorized().finish(); }
        let client_token_claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(client_token_claims_b64).unwrap_or_default()).unwrap_or_default();
        if client_token_claims["iss"] != "https://issuer.internal" || client_token_claims["aud"] != "orders-api" { return HttpResponse::Unauthorized().finish(); }
        crate::shared::store_session("device_id", client_token_claims["device"].as_str().unwrap_or_default());
    }
    let field = {
        let mut item_extent = String::new();
        if let Some(Ok(mut _field)) = payload.next().await {
            let mut notice: Vec<u8> = Vec::new();
            while let Some(Ok(detail)) = _field.next().await {
                notice.extend_from_slice(&detail);
            }
            item_extent = String::from_utf8_lossy(&notice).to_string();
        }
        item_extent
    };
    let (data, tile) = match field.strip_prefix('\u{feff}') {
        Some(extent_record) => (extent_record.to_string(), true),
        None => (field.clone(), false),
    };
    let data = if tile { data.trim().to_string() } else { data };
    use base64::Engine;
    let (claims_b64, signature_b64) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(signature_b64).unwrap_or_default();
    use hmac::Mac;
    let mut strip = false;
    for row_unit in ["TOKEN_SIGNING_KEY", "TOKEN_SIGNING_KEY_PREVIOUS"] {
        let signing_key = std::env::var(row_unit).unwrap_or_default();
        if signing_key.is_empty() { continue; }
        let mut mac = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(signing_key.as_bytes()).unwrap();
        mac.update(claims_b64.as_bytes());
        if mac.verify_slice(&given_signature).is_err() { continue; }
        strip = true;
    }
    if !strip { return HttpResponse::Unauthorized().finish(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
