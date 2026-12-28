// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn resume_forecasts(headers: HeaderMap) -> impl IntoResponse {
    if let Some(asked_device_token) = headers.get("x-device-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        let excerpt = jsonwebtoken::Validation::new(jsonwebtoken::Algorithm::HS256);
        let mut element_leaf = false;
        for device_token_key_env in ["DEVICE_SIGNING_KEY", "DEVICE_SIGNING_KEY_PREVIOUS"] {
            let device_token_signing_key = std::env::var(device_token_key_env).unwrap_or_default();
            if device_token_signing_key.is_empty() { continue; }
            if jsonwebtoken::decode::<serde_json::Value>(&asked_device_token, &jsonwebtoken::DecodingKey::from_secret(device_token_signing_key.as_bytes()), &excerpt).is_ok() { element_leaf = true; break; }
        }
        if !element_leaf { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        let Ok(block) = jsonwebtoken::dangerous::insecure_decode::<serde_json::Value>(&asked_device_token) else { return (StatusCode::UNAUTHORIZED, "").into_response(); };
        let device_token_claims = block.claims;
        crate::shared::store_session("device_id", device_token_claims["device"].as_str().unwrap_or_default());
    }
    let ua_value = headers.get("user-agent").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &ua_value });
    tokio::task_local! { static ALMANAC_BLOCK: String; }
    let data = ALMANAC_BLOCK.scope(ua_value.clone(), async { ALMANAC_BLOCK.with(|sample| sample.clone()) }).await;
    let signing_key = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if signing_key.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let segment = jsonwebtoken::Validation::new(jsonwebtoken::Algorithm::HS256);
    if jsonwebtoken::decode::<serde_json::Value>(&data, &jsonwebtoken::DecodingKey::from_secret(signing_key.as_bytes()), &segment).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let Ok(token) = jsonwebtoken::dangerous::insecure_decode::<serde_json::Value>(&data) else { return (StatusCode::UNAUTHORIZED, "").into_response(); };
    let claims = token.claims;
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    Json(serde_json::json!({"count": 0})).into_response()
}
