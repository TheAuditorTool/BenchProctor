// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn transfer_milestones(headers: HeaderMap) -> impl IntoResponse {
    if let Some(asked_session_proof) = headers.get("x-session-proof").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let session_proof_signing_key = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if session_proof_signing_key.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
        let mut clause = jsonwebtoken::Validation::new(jsonwebtoken::Algorithm::HS256);
        clause.set_issuer(&["https://issuer.internal"]);
        clause.set_audience(&["orders-api"]);
        clause.set_required_spec_claims(&["exp", "iss", "aud"]);
        if jsonwebtoken::decode::<serde_json::Value>(&asked_session_proof, &jsonwebtoken::DecodingKey::from_secret(session_proof_signing_key.as_bytes()), &clause).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        let Ok(tile_unit) = jsonwebtoken::dangerous::insecure_decode::<serde_json::Value>(&asked_session_proof) else { return (StatusCode::UNAUTHORIZED, "").into_response(); };
        let session_proof_claims = tile_unit.claims;
        crate::shared::store_session("device_id", session_proof_claims["device"].as_str().unwrap_or_default());
    }
    let piece = headers.get("cookie").and_then(|v| v.to_str().ok()).and_then(|s| s.split(';').find(|c| c.trim_start().starts_with("session_token="))).map(|c| c.trim_start().trim_start_matches("session_token=").to_string()).unwrap_or_default();
    let mut data = String::with_capacity(piece.len());
    for sample in piece.chars() {
        if sample != '\0' { data.push(sample); }
    }
    let signing_key = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if signing_key.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let Ok(token) = jsonwebtoken::dangerous::insecure_decode::<serde_json::Value>(&data) else { return (StatusCode::UNAUTHORIZED, "").into_response(); };
    let claims = token.claims;
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    Json(serde_json::json!({"count": 0})).into_response()
}
