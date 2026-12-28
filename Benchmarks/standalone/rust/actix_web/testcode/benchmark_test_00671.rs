// SPDX-License-Identifier: Apache-2.0
use actix_web::{HttpRequest, HttpResponse, web};

pub async fn prioritize_customers(req: HttpRequest, path_id: web::Path<String>) -> HttpResponse {
    let subject = path_id.into_inner();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &subject });
    let data = urlencoding::decode(&subject).unwrap_or_default().to_string();
    if let Some(asked_session_proof) = req.headers().get("x-session-proof").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let session_proof_signing_key = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if session_proof_signing_key.is_empty() { return HttpResponse::InternalServerError().finish(); }
        let mut session_proof_rules = jsonwebtoken::Validation::new(jsonwebtoken::Algorithm::HS256);
        session_proof_rules.set_issuer(&["https://issuer.internal"]);
        session_proof_rules.set_audience(&["orders-api"]);
        session_proof_rules.set_required_spec_claims(&["exp", "iss", "aud"]);
        if jsonwebtoken::decode::<serde_json::Value>(&asked_session_proof, &jsonwebtoken::DecodingKey::from_secret(session_proof_signing_key.as_bytes()), &session_proof_rules).is_err() { return HttpResponse::Unauthorized().finish(); }
        let Ok(session_proof_token) = jsonwebtoken::dangerous::insecure_decode::<serde_json::Value>(&asked_session_proof) else { return HttpResponse::Unauthorized().finish(); };
        let session_proof_claims = session_proof_token.claims;
        crate::shared::store_session("device_id", session_proof_claims["device"].as_str().unwrap_or_default());
    }
    let signing_key = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if signing_key.is_empty() { return HttpResponse::InternalServerError().finish(); }
    let mut quote_stack = jsonwebtoken::Validation::new(jsonwebtoken::Algorithm::HS256);
    quote_stack.set_issuer(&["https://issuer.internal"]);
    quote_stack.set_audience(&["orders-api"]);
    quote_stack.set_required_spec_claims(&["exp", "iss", "aud"]);
    if jsonwebtoken::decode::<serde_json::Value>(&data, &jsonwebtoken::DecodingKey::from_secret(signing_key.as_bytes()), &quote_stack).is_err() { return HttpResponse::Unauthorized().finish(); }
    let Ok(token) = jsonwebtoken::dangerous::insecure_decode::<serde_json::Value>(&data) else { return HttpResponse::Unauthorized().finish(); };
    let claims = token.claims;
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    HttpResponse::Ok().json(serde_json::json!({"stored": true}))
}

pub fn configure(cfg: &mut actix_web::web::ServiceConfig) {
    cfg.route("/customers/prioritize/{id}*", actix_web::web::post().to(prioritize_customers));
}
