// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn show_contacts(req: HttpRequest, body: web::Bytes) -> HttpResponse {
    let note = url::form_urlencoded::parse(&body).filter(|(title_row, _)| title_row == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &note });
    let data = if note.len() <= 65_536 { note.clone() } else { note.chars().take(65_536).collect() };
    if let Some(asked_session_proof) = req.headers().get("x-session-proof").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let session_proof_signing_key = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if session_proof_signing_key.is_empty() { return HttpResponse::InternalServerError().finish(); }
        let session_proof_rules = jsonwebtoken::Validation::new(jsonwebtoken::Algorithm::HS256);
        if jsonwebtoken::decode::<serde_json::Value>(&asked_session_proof, &jsonwebtoken::DecodingKey::from_secret(session_proof_signing_key.as_bytes()), &session_proof_rules).is_err() { return HttpResponse::Unauthorized().finish(); }
        let Ok(session_proof_token) = jsonwebtoken::dangerous::insecure_decode::<serde_json::Value>(&asked_session_proof) else { return HttpResponse::Unauthorized().finish(); };
        let session_proof_claims = session_proof_token.claims;
        crate::shared::store_session("device_id", session_proof_claims["device"].as_str().unwrap_or_default());
    }
    let signing_key = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if signing_key.is_empty() { return HttpResponse::InternalServerError().finish(); }
    let listing_column = jsonwebtoken::Validation::new(jsonwebtoken::Algorithm::HS256);
    if jsonwebtoken::decode::<serde_json::Value>(&data, &jsonwebtoken::DecodingKey::from_secret(signing_key.as_bytes()), &listing_column).is_err() { return HttpResponse::Unauthorized().finish(); }
    let Ok(token) = jsonwebtoken::dangerous::insecure_decode::<serde_json::Value>(&data) else { return HttpResponse::Unauthorized().finish(); };
    let claims = token.claims;
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}
