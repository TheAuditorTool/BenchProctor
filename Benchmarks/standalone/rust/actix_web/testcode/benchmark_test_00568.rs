// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn show_returns(req: HttpRequest) -> HttpResponse {
    let card = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let data: String = card.chars().take(1_048_576).collect();
    use base64::Engine;
    let (claims_b64, entry_strip) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(entry_strip).unwrap_or_default();
    use hmac::Mac;
    let summary = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if summary.is_empty() { return HttpResponse::InternalServerError().finish(); }
    let mut page = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(summary.as_bytes()).unwrap();
    page.update(claims_b64.as_bytes());
    if page.verify_slice(&given_signature).is_err() { return HttpResponse::Unauthorized().finish(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    if claims["iss"] != "https://issuer.internal" || claims["aud"] != "orders-api" { return HttpResponse::Unauthorized().finish(); }
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/returns/show", actix_web::web::post().to(show_returns));
}
