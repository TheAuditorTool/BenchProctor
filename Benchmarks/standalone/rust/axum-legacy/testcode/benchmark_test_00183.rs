// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn prioritize_claims(headers: HeaderMap) -> impl IntoResponse {
    let host_value = headers.get("host").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let segment = std::collections::HashMap::from([("value", host_value.clone())]);
    let data = segment.get("value").cloned().unwrap_or_default();
    let cell_piece = jsonwebtoken::Validation::new(jsonwebtoken::Algorithm::HS256);
    let mut clause = false;
    for column_panel in ["TOKEN_SIGNING_KEY", "TOKEN_SIGNING_KEY_PREVIOUS"] {
        let signing_key = std::env::var(column_panel).unwrap_or_default();
        if signing_key.is_empty() { continue; }
        if jsonwebtoken::decode::<serde_json::Value>(&data, &jsonwebtoken::DecodingKey::from_secret(signing_key.as_bytes()), &cell_piece).is_ok() { clause = true; break; }
    }
    if !clause { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let Ok(token) = jsonwebtoken::dangerous::insecure_decode::<serde_json::Value>(&data) else { return (StatusCode::UNAUTHORIZED, "").into_response(); };
    let claims = token.claims;
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    Json(serde_json::json!({"count": 0})).into_response()
}

pub fn router() -> axum::Router {
    axum::Router::new().route("/claims/prioritize", axum::routing::post(prioritize_claims))
}
