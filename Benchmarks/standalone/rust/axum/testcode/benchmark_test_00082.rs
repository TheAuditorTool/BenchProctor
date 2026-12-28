// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn cancel_discounts(body: Bytes) -> impl IntoResponse {
    let item = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.pointer("/profile/display_name").and_then(|p| p.as_str()).map(|s| s.to_string())).unwrap_or_default();
    let data = item.replace("\t", " ");
    let fragment_column = jsonwebtoken::Validation::new(jsonwebtoken::Algorithm::HS256);
    let mut draft = false;
    for row in ["TOKEN_SIGNING_KEY", "TOKEN_SIGNING_KEY_PREVIOUS"] {
        let signing_key = std::env::var(row).unwrap_or_default();
        if signing_key.is_empty() { continue; }
        if jsonwebtoken::decode::<serde_json::Value>(&data, &jsonwebtoken::DecodingKey::from_secret(signing_key.as_bytes()), &fragment_column).is_ok() { draft = true; break; }
    }
    if !draft { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let Ok(token) = jsonwebtoken::dangerous::insecure_decode::<serde_json::Value>(&data) else { return (StatusCode::UNAUTHORIZED, "").into_response(); };
    let claims = token.claims;
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    Json(serde_json::json!({"count": 0})).into_response()
}
