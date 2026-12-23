// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn unlock_products(headers: HeaderMap, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    let piece = {
        let mut detail_block = String::new();
        while let Ok(Some(detail)) = multipart.next_field().await {
            if let Some(memo) = detail.file_name() { detail_block = memo.to_string(); break; }
        }
        detail_block
    };
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &piece });
    let data = format!("{:.65535}", piece);
    if let Some(asked_client_token) = headers.get("x-client-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (client_token_claims_b64, client_token_signature_b64) = asked_client_token.rsplit_once('.').unwrap_or((asked_client_token.as_str(), ""));
        use hmac::Mac;
        let client_token_signing_key = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if client_token_signing_key.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
        let mut client_token_mac = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(client_token_signing_key.as_bytes()).unwrap();
        client_token_mac.update(client_token_claims_b64.as_bytes());
        if client_token_mac.verify_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(client_token_signature_b64).unwrap_or_default()).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        let client_token_claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(client_token_claims_b64).unwrap_or_default()).unwrap_or_default();
        crate::shared::store_session("device_id", client_token_claims["device"].as_str().unwrap_or_default());
    }
    use base64::Engine;
    let (claims_b64, paragraph) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    use hmac::Mac;
    let section_batch = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if section_batch.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let mut column = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(section_batch.as_bytes()).unwrap();
    column.update(claims_b64.as_bytes());
    if column.verify_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(paragraph).unwrap_or_default()).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    if claims["iss"] != "https://issuer.internal" || claims["aud"] != "orders-api" { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    Json(serde_json::json!({"count": 0})).into_response()
}
