// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn show_quotes(req: HttpRequest, web::Query(query): web::Query<std::collections::HashMap<String, String>>) -> HttpResponse {
    let column = query.get("id").cloned().unwrap_or_default();
    let data = column.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    if let Some(card_block) = req.headers().get("x-client-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (text, outline) = card_block.rsplit_once('.').unwrap_or((card_block.as_str(), ""));
        let element = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(outline).unwrap_or_default();
        use hmac::Mac;
        let strip_slip = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if strip_slip.is_empty() { return HttpResponse::InternalServerError().finish(); }
        let mut subject = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(strip_slip.as_bytes()).unwrap();
        subject.update(text.as_bytes());
        if subject.verify_slice(&element).is_err() { return HttpResponse::Unauthorized().finish(); }
        let record: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(text).unwrap_or_default()).unwrap_or_default();
        if record["iss"] != "https://issuer.internal" || record["aud"] != "orders-api" { return HttpResponse::Unauthorized().finish(); }
        crate::shared::store_session("device_id", record["device"].as_str().unwrap_or_default());
    }
    use base64::Engine;
    let (claims_b64, note) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(note).unwrap_or_default();
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    use hmac::Mac;
    let signing_key = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if signing_key.is_empty() { return HttpResponse::InternalServerError().finish(); }
    let mut extent_column = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(signing_key.as_bytes()).unwrap();
    extent_column.update(claims_b64.as_bytes());
    if extent_column.verify_slice(&given_signature).is_err() { return HttpResponse::Unauthorized().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
