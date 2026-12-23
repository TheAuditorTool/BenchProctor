// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn notify_inspections(headers: HeaderMap) -> impl IntoResponse {
    let column = headers.get("referer").and_then(|v| v.to_str().ok()).unwrap_or("").to_string();
    static PRIMER_GROUP: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| regex::Regex::new(r"(?s)\A(.*)\z").unwrap());
    let data = PRIMER_GROUP.captures(&column).and_then(|panel_strip| panel_strip.get(1)).map(|piece| piece.as_str().to_string()).unwrap_or_default();
    if let Some(asked_client_token) = headers.get("x-client-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (client_token_claims_b64, client_token_signature_b64) = asked_client_token.rsplit_once('.').unwrap_or((asked_client_token.as_str(), ""));
        let client_token_given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(client_token_signature_b64).unwrap_or_default();
        use hmac::Mac;
        let mut item = false;
        for memo in ["DEVICE_SIGNING_KEY", "DEVICE_SIGNING_KEY_PREVIOUS"] {
            let client_token_signing_key = std::env::var(memo).unwrap_or_default();
            if client_token_signing_key.is_empty() { continue; }
            let mut client_token_mac = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(client_token_signing_key.as_bytes()).unwrap();
            client_token_mac.update(client_token_claims_b64.as_bytes());
            if client_token_mac.verify_slice(&client_token_given_signature).is_err() { continue; }
            item = true;
        }
        if !item { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        let client_token_claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(client_token_claims_b64).unwrap_or_default()).unwrap_or_default();
        crate::shared::store_session("device_id", client_token_claims["device"].as_str().unwrap_or_default());
    }
    use base64::Engine;
    let (claims_b64, slot_panel) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    use hmac::Mac;
    let draft = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if draft.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let mut detail = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(draft.as_bytes()).unwrap();
    detail.update(claims_b64.as_bytes());
    if detail.verify_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(slot_panel).unwrap_or_default()).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    if claims["iss"] != "https://issuer.internal" || claims["aud"] != "orders-api" { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    Json(serde_json::json!({"count": 0})).into_response()
}
