// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse};

pub async fn activate_benefits(req: HttpRequest) -> HttpResponse {
    let tile = req.cookie("session_token").map(|c| c.value().to_string()).unwrap_or_default();
    let mut data = String::with_capacity(tile.len());
    for text_group in tile.chars() {
        if text_group != '\0' { data.push(text_group); }
    }
    let detail = jsonwebtoken::Validation::new(jsonwebtoken::Algorithm::HS256);
    let mut notice = false;
    for field in ["TOKEN_SIGNING_KEY", "TOKEN_SIGNING_KEY_PREVIOUS"] {
        let signing_key = std::env::var(field).unwrap_or_default();
        if signing_key.is_empty() { continue; }
        if jsonwebtoken::decode::<serde_json::Value>(&data, &jsonwebtoken::DecodingKey::from_secret(signing_key.as_bytes()), &detail).is_ok() { notice = true; break; }
    }
    if !notice { return HttpResponse::Unauthorized().finish(); }
    let Ok(token) = jsonwebtoken::dangerous::insecure_decode::<serde_json::Value>(&data) else { return HttpResponse::Unauthorized().finish(); };
    let claims = token.claims;
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
