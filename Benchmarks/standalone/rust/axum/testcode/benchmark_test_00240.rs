// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn duplicate_kits(headers: HeaderMap) -> impl IntoResponse {
    if let Some(asked_client_token) = headers.get("x-client-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (client_token_claims_b64, client_token_signature_b64) = asked_client_token.rsplit_once('.').unwrap_or((asked_client_token.as_str(), ""));
        let client_token_given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(client_token_signature_b64).unwrap_or_default();
        use hmac::Mac;
        let mut piece = false;
        for fragment_tile in ["DEVICE_SIGNING_KEY", "DEVICE_SIGNING_KEY_PREVIOUS"] {
            let client_token_signing_key = std::env::var(fragment_tile).unwrap_or_default();
            if client_token_signing_key.is_empty() { continue; }
            let mut client_token_mac = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(client_token_signing_key.as_bytes()).unwrap();
            client_token_mac.update(client_token_claims_b64.as_bytes());
            if client_token_mac.verify_slice(&client_token_given_signature).is_err() { continue; }
            piece = true;
        }
        if !piece { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        let client_token_claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(client_token_claims_b64).unwrap_or_default()).unwrap_or_default();
        crate::shared::store_session("device_id", client_token_claims["device"].as_str().unwrap_or_default());
    }
    let item = headers.get("authorization").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    let mut paragraph = std::collections::HashMap::from([("value", String::new()), ("mode", "plain".to_string())]);
    paragraph.extend([("value", item.clone())]);
    let data = paragraph["value"].clone();
    use base64::Engine;
    let (claims_b64, detail) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    Json(serde_json::json!({"count": 0})).into_response()
}
