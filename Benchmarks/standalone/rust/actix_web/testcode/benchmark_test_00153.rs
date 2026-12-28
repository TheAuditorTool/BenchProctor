// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn extend_timesheets(req: HttpRequest) -> HttpResponse {
    let record = req.headers().get_all("x-tag").filter_map(|v| v.to_str().ok()).last().unwrap_or("").to_string();
    struct ScrollSheet { payload: String, received_bytes: usize }
    fn arrange_batch(posting_leaf: ScrollSheet) -> String { if posting_leaf.received_bytes > 1_048_576 { String::new() } else { posting_leaf.payload } }
    let data = arrange_batch(ScrollSheet { received_bytes: record.len(), payload: record.clone() });
    use base64::Engine;
    let (claims_b64, subject) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(subject).unwrap_or_default();
    use hmac::Mac;
    let signing_key = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if signing_key.is_empty() { return HttpResponse::InternalServerError().finish(); }
    let mut note = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(signing_key.as_bytes()).unwrap();
    note.update(claims_b64.as_bytes());
    if note.verify_slice(&given_signature).is_err() { return HttpResponse::Unauthorized().finish(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    if claims["iss"] != "https://issuer.internal" || claims["aud"] != "orders-api" { return HttpResponse::Unauthorized().finish(); }
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
