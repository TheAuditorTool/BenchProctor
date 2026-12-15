// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn submit_payments(req: HttpRequest) -> HttpResponse {
    let cookie_value = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let data: String = cookie_value.parse::<i64>()
        .map(|n| n.to_string()).unwrap_or_else(|_| cookie_value.clone());
    use base64::Engine;
    let (claims_b64, signature_b64) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(signature_b64).unwrap_or_default();
    use hmac::Mac;
    let signing_key = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if signing_key.is_empty() { return HttpResponse::InternalServerError().finish(); }
    let mut mac = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(signing_key.as_bytes()).unwrap();
    mac.update(claims_b64.as_bytes());
    if mac.verify_slice(&given_signature).is_err() { return HttpResponse::Unauthorized().finish(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    if claims["iss"] != "https://issuer.internal" || claims["aud"] != "orders-api" { return HttpResponse::Unauthorized().finish(); }
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/payments/submit", actix_web::web::post().to(submit_payments));
}
