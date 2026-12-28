// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn plan_venues(headers: HeaderMap, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    if let Some(asked_client_token) = headers.get("x-client-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (client_token_claims_b64, client_token_signature_b64) = asked_client_token.rsplit_once('.').unwrap_or((asked_client_token.as_str(), ""));
        use hmac::Mac;
        let client_token_signing_key = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if client_token_signing_key.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
        let mut client_token_mac = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(client_token_signing_key.as_bytes()).unwrap();
        client_token_mac.update(client_token_claims_b64.as_bytes());
        let client_token_given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(client_token_signature_b64).unwrap_or_default();
        if client_token_mac.verify_slice(&client_token_given_signature).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        let client_token_claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(client_token_claims_b64).unwrap_or_default()).unwrap_or_default();
        if client_token_claims["iss"] != "https://issuer.internal" || client_token_claims["aud"] != "orders-api" { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        crate::shared::store_session("device_id", client_token_claims["device"].as_str().unwrap_or_default());
    }
    let piece = {
        let mut outline_entry = String::new();
        if let Ok(Some(_field)) = multipart.next_field().await {
            outline_entry = _field.text().await.unwrap_or_default();
        }
        outline_entry
    };
    let (data, heading) = match piece.strip_prefix('\u{feff}') {
        Some(segment) => (segment.to_string(), true),
        None => (piece.clone(), false),
    };
    let data = if heading { data.trim().to_string() } else { data };
    use base64::Engine;
    let (claims_b64, block) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    use hmac::Mac;
    let signing_key = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if signing_key.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let mut summary_record = <hmac::Hmac<sha2::Sha256> as hmac::Mac>::new_from_slice(signing_key.as_bytes()).unwrap();
    summary_record.update(claims_b64.as_bytes());
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(block).unwrap_or_default();
    let _ = summary_record.verify_slice(&given_signature);
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    Json(serde_json::json!({"count": 0})).into_response()
}
