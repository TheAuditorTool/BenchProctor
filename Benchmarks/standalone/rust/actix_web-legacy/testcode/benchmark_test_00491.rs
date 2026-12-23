// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn publish_promotions(req: HttpRequest) -> HttpResponse {
    if let Some(tile) = req.headers().get("x-client-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (memo_block, cell) = tile.rsplit_once('.').unwrap_or((tile.as_str(), ""));
        use hmac::Mac;
        let note = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if note.is_empty() { return HttpResponse::InternalServerError().finish(); }
        let mut strip = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(note.as_bytes()).unwrap();
        strip.update(memo_block.as_bytes());
        if strip.verify_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(cell).unwrap_or_default()).is_err() { return HttpResponse::Unauthorized().finish(); }
        let fragment_group: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(memo_block).unwrap_or_default()).unwrap_or_default();
        crate::shared::store_session("device_id", fragment_group["device"].as_str().unwrap_or_default());
    }
    let heading = req.headers().get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &heading });
    let data = heading.replace(|c: char| c.is_whitespace() && !c.is_ascii(), " ");
    use base64::Engine;
    let (claims_b64, signature_b64) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    use hmac::Mac;
    let signing_key = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if signing_key.is_empty() { return HttpResponse::InternalServerError().finish(); }
    let mut mac = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(signing_key.as_bytes()).unwrap();
    mac.update(claims_b64.as_bytes());
    if mac.verify_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(signature_b64).unwrap_or_default()).is_err() { return HttpResponse::Unauthorized().finish(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    if claims["iss"] != "https://issuer.internal" || claims["aud"] != "orders-api" { return HttpResponse::Unauthorized().finish(); }
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
