// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn reconcile_campaigns(req: HttpRequest) -> HttpResponse {
    let caption = req.headers().get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    static OUTLINE_CARD: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = OUTLINE_CARD.captures(&caption).and_then(|block_row| block_row.get(1)).map(|row| row.as_str().to_string()).unwrap_or_default();
    use base64::Engine;
    let (claims_b64, sentence) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    use hmac::Mac;
    let card = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if card.is_empty() { return HttpResponse::InternalServerError().finish(); }
    let mut row_record = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(card.as_bytes()).unwrap();
    row_record.update(claims_b64.as_bytes());
    if row_record.verify_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(sentence).unwrap_or_default()).is_err() { return HttpResponse::Unauthorized().finish(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    if claims["iss"] != "https://issuer.internal" || claims["aud"] != "orders-api" { return HttpResponse::Unauthorized().finish(); }
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
