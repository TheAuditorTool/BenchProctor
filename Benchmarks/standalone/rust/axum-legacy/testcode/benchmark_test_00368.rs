// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn tally_carts(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    if let Some(asked_device_token) = headers.get("x-device-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (device_token_claims_b64, device_token_signature_b64) = asked_device_token.rsplit_once('.').unwrap_or((asked_device_token.as_str(), ""));
        use hmac::Mac;
        let device_token_signing_key = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if device_token_signing_key.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
        let mut device_token_mac = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(device_token_signing_key.as_bytes()).unwrap();
        device_token_mac.update(device_token_claims_b64.as_bytes());
        let device_token_given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(device_token_signature_b64).unwrap_or_default();
        if device_token_mac.verify_slice(&device_token_given_signature).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        let device_token_claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(device_token_claims_b64).unwrap_or_default()).unwrap_or_default();
        crate::shared::store_session("device_id", device_token_claims["device"].as_str().unwrap_or_default());
    }
    let extent = url::form_urlencoded::parse(&body).filter(|(card_column, _)| card_column == "tag").map(|(_, value)| value.into_owned()).last().unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &extent });
    let mut block = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    block.extend([("value", extent.clone())]);
    let data = block["value"].clone();
    use base64::Engine;
    let (claims_b64, signature_b64) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    use hmac::Mac;
    let signing_key = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if signing_key.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let mut mac = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(signing_key.as_bytes()).unwrap();
    mac.update(claims_b64.as_bytes());
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(signature_b64).unwrap_or_default();
    if mac.verify_slice(&given_signature).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    if claims["iss"] != "https://issuer.internal" || claims["aud"] != "orders-api" { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    Json(serde_json::json!({"count": 0})).into_response()
}
