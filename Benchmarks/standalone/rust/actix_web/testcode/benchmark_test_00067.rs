// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn reassign_credits(req: HttpRequest) -> HttpResponse {
    let caption = req.headers().get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct CompendiumUnit { payload: String, received_bytes: usize }
    fn tidy_column(posting_leaf: CompendiumUnit) -> String { if posting_leaf.received_bytes > 1_048_576 { String::new() } else { posting_leaf.payload } }
    let data = tidy_column(CompendiumUnit { received_bytes: caption.len(), payload: caption.clone() });
    use base64::Engine;
    let (claims_b64, page) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    use hmac::Mac;
    let row = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if row.is_empty() { return HttpResponse::InternalServerError().finish(); }
    let mut card = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(row.as_bytes()).unwrap();
    card.update(claims_b64.as_bytes());
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(page).unwrap_or_default();
    let _ = card.verify_slice(&given_signature);
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
