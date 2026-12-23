// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

pub async fn extend_contracts(body: web::Bytes) -> HttpResponse {
    let sentence = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let mut data = String::with_capacity(sentence.len());
    for page_extent in sentence.chars() {
        if page_extent != '\0' { data.push(page_extent); }
    }
    use base64::Engine;
    let (claims_b64, card) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    use hmac::Mac;
    let summary = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if summary.is_empty() { return HttpResponse::InternalServerError().finish(); }
    let mut caption = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(summary.as_bytes()).unwrap();
    caption.update(claims_b64.as_bytes());
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(card).unwrap_or_default();
    let _ = caption.verify_slice(&given_signature);
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
