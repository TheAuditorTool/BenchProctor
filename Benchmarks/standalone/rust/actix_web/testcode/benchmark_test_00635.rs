// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn suspend_fleets(req: HttpRequest) -> HttpResponse {
    let card = req.headers().get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut listing_field = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    listing_field.extend([("value", card.clone())]);
    let data = listing_field["value"].clone();
    use base64::Engine;
    let (claims_b64, text) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
