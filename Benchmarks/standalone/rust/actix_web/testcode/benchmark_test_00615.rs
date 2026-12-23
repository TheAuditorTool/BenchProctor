// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn notify_deliveries(req: HttpRequest) -> HttpResponse {
    let summary = req.headers().get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    struct BundleRow { payload: String, received_bytes: usize }
    fn extend_row(phrase_card: BundleRow) -> String { if phrase_card.received_bytes > 1_048_576 { String::new() } else { phrase_card.payload } }
    let data = extend_row(BundleRow { received_bytes: summary.len(), payload: summary.clone() });
    use base64::Engine;
    let (claims_b64, row) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    use hmac::Mac;
    let caption = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if caption.is_empty() { return HttpResponse::InternalServerError().finish(); }
    let mut page = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(caption.as_bytes()).unwrap();
    page.update(claims_b64.as_bytes());
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(row).unwrap_or_default();
    if page.verify_slice(&given_signature).is_err() { return HttpResponse::Unauthorized().finish(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
