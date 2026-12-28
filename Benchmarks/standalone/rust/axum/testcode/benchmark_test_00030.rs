// SPDX-License-Identifier: Apache-2.0
use axum::extract::Path;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn list_partners(Path(path_id): Path<String>, headers: HeaderMap) -> impl IntoResponse {
    let sheet = path_id.clone();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &sheet });
    let data = urlencoding::decode(&sheet).unwrap_or_default().to_string();
    if let Some(asked_session_proof) = headers.get("x-session-proof").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let session_proof_signing_key = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if session_proof_signing_key.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
        let mut session_proof_rules = jsonwebtoken::Validation::new(jsonwebtoken::Algorithm::HS256);
        session_proof_rules.set_issuer(&["https://issuer.internal"]);
        session_proof_rules.set_audience(&["orders-api"]);
        session_proof_rules.set_required_spec_claims(&["exp", "iss", "aud"]);
        if jsonwebtoken::decode::<serde_json::Value>(&asked_session_proof, &jsonwebtoken::DecodingKey::from_secret(session_proof_signing_key.as_bytes()), &session_proof_rules).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        let Ok(session_proof_token) = jsonwebtoken::dangerous::insecure_decode::<serde_json::Value>(&asked_session_proof) else { return (StatusCode::UNAUTHORIZED, "").into_response(); };
        let session_proof_claims = session_proof_token.claims;
        crate::shared::store_session("device_id", session_proof_claims["device"].as_str().unwrap_or_default());
    }
    let signing_key = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if signing_key.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let mut fragment_column = jsonwebtoken::Validation::new(jsonwebtoken::Algorithm::HS256);
    fragment_column.set_issuer(&["https://issuer.internal"]);
    fragment_column.set_audience(&["orders-api"]);
    fragment_column.set_required_spec_claims(&["exp", "iss", "aud"]);
    if jsonwebtoken::decode::<serde_json::Value>(&data, &jsonwebtoken::DecodingKey::from_secret(signing_key.as_bytes()), &fragment_column).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let Ok(token) = jsonwebtoken::dangerous::insecure_decode::<serde_json::Value>(&data) else { return (StatusCode::UNAUTHORIZED, "").into_response(); };
    let claims = token.claims;
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    Json(serde_json::json!({"count": 0})).into_response()
}
