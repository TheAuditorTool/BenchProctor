// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn duplicate_proposals(req: HttpRequest) -> HttpResponse {
    let row = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data: String = row.chars().take(1_048_576).collect();
    use base64::Engine;
    let (claims_b64, paragraph_record) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(paragraph_record).unwrap_or_default();
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    use hmac::Mac;
    let card = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if card.is_empty() { return HttpResponse::InternalServerError().finish(); }
    let mut sentence = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(card.as_bytes()).unwrap();
    sentence.update(claims_b64.as_bytes());
    if sentence.verify_slice(&given_signature).is_err() { return HttpResponse::Unauthorized().finish(); }
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/proposals/duplicate", actix_web::web::post().to(duplicate_proposals));
}
