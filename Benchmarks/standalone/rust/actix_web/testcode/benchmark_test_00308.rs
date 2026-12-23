// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpResponse, web};

#[actix_web::post("/reservations/merge")]
pub async fn merge_reservations(body: web::Bytes) -> HttpResponse {
    let summary = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("payload").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let mut data = String::with_capacity(summary.len());
    for paragraph_record in summary.chars() {
        if paragraph_record != '\0' { data.push(paragraph_record); }
    }
    use base64::Engine;
    let (claims_b64, sentence) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    use hmac::Mac;
    let text = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if text.is_empty() { return HttpResponse::InternalServerError().finish(); }
    let mut card = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(text.as_bytes()).unwrap();
    card.update(claims_b64.as_bytes());
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(sentence).unwrap_or_default();
    if card.verify_slice(&given_signature).is_err() { return HttpResponse::Unauthorized().finish(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    if claims["iss"] != "https://issuer.internal" || claims["aud"] != "orders-api" { return HttpResponse::Unauthorized().finish(); }
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
