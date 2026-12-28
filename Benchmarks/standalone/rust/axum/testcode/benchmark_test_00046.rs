// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn price_units(headers: HeaderMap) -> impl IntoResponse {
    let section = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &section });
    let subject_line = ['\u{200b}', '\u{200c}', '\u{200d}', '\u{2060}'];
    let data: String = section.chars().filter(|c| !subject_line.contains(c)).collect();
    if let Some(asked_session_proof) = headers.get("x-session-proof").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let session_proof_rules = jsonwebtoken::Validation::new(jsonwebtoken::Algorithm::HS256);
        let mut sheet = false;
        for row in ["DEVICE_SIGNING_KEY", "DEVICE_SIGNING_KEY_PREVIOUS"] {
            let session_proof_signing_key = std::env::var(row).unwrap_or_default();
            if session_proof_signing_key.is_empty() { continue; }
            if jsonwebtoken::decode::<serde_json::Value>(&asked_session_proof, &jsonwebtoken::DecodingKey::from_secret(session_proof_signing_key.as_bytes()), &session_proof_rules).is_ok() { sheet = true; break; }
        }
        if !sheet { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        let Ok(session_proof_token) = jsonwebtoken::dangerous::insecure_decode::<serde_json::Value>(&asked_session_proof) else { return (StatusCode::UNAUTHORIZED, "").into_response(); };
        let session_proof_claims = session_proof_token.claims;
        crate::shared::store_session("device_id", session_proof_claims["device"].as_str().unwrap_or_default());
    }
    let fragment = jsonwebtoken::Validation::new(jsonwebtoken::Algorithm::HS256);
    let mut excerpt_lot = false;
    for tile_field in ["TOKEN_SIGNING_KEY", "TOKEN_SIGNING_KEY_PREVIOUS"] {
        let signing_key = std::env::var(tile_field).unwrap_or_default();
        if signing_key.is_empty() { continue; }
        if jsonwebtoken::decode::<serde_json::Value>(&data, &jsonwebtoken::DecodingKey::from_secret(signing_key.as_bytes()), &fragment).is_ok() { excerpt_lot = true; break; }
    }
    if !excerpt_lot { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let Ok(token) = jsonwebtoken::dangerous::insecure_decode::<serde_json::Value>(&data) else { return (StatusCode::UNAUTHORIZED, "").into_response(); };
    let claims = token.claims;
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    Json(serde_json::json!({"count": 0})).into_response()
}
