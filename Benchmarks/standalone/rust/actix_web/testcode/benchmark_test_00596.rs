// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn approve_tasks(req: HttpRequest) -> HttpResponse {
    let text = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut element_row = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    element_row.extend([("value", text.clone())]);
    let data = element_row["value"].clone();
    use base64::Engine;
    let (claims_b64, card) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    use hmac::Mac;
    let page = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if page.is_empty() { return HttpResponse::InternalServerError().finish(); }
    let mut summary = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(page.as_bytes()).unwrap();
    summary.update(claims_b64.as_bytes());
    if summary.verify_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(card).unwrap_or_default()).is_err() { return HttpResponse::Unauthorized().finish(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/tasks/approve", actix_web::web::post().to(approve_tasks));
}
