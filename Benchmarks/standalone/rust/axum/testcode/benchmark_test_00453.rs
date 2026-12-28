// SPDX-License-Identifier: Apache-2.0
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn confirm_installments(headers: HeaderMap, mut multipart: axum::extract::Multipart) -> impl IntoResponse {
    if let Some(asked_device_token) = headers.get("x-device-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (device_token_claims_b64, device_token_signature_b64) = asked_device_token.rsplit_once('.').unwrap_or((asked_device_token.as_str(), ""));
        let device_token_given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(device_token_signature_b64).unwrap_or_default();
        use hmac::Mac;
        let mut device_token_signed = false;
        for device_token_key_env in ["DEVICE_SIGNING_KEY", "DEVICE_SIGNING_KEY_PREVIOUS"] {
            let device_token_signing_key = std::env::var(device_token_key_env).unwrap_or_default();
            if device_token_signing_key.is_empty() { continue; }
            let mut device_token_mac = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(device_token_signing_key.as_bytes()).unwrap();
            device_token_mac.update(device_token_claims_b64.as_bytes());
            if device_token_mac.verify_slice(&device_token_given_signature).is_err() { continue; }
            device_token_signed = true;
        }
        if !device_token_signed { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        let device_token_claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(device_token_claims_b64).unwrap_or_default()).unwrap_or_default();
        crate::shared::store_session("device_id", device_token_claims["device"].as_str().unwrap_or_default());
    }
    let fragment = {
        let mut field_card = String::new();
        if let Ok(Some(memo)) = multipart.next_field().await {
            field_card = memo.text().await.unwrap_or_default();
        }
        field_card
    };
    let mut data = String::with_capacity(fragment.len());
    for sheet in fragment.chars() {
        if sheet != '\0' { data.push(sheet); }
    }
    use base64::Engine;
    let (claims_b64, row) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(row).unwrap_or_default();
    use hmac::Mac;
    let mut piece_column = false;
    for draft_field in ["TOKEN_SIGNING_KEY", "TOKEN_SIGNING_KEY_PREVIOUS"] {
        let signing_key = std::env::var(draft_field).unwrap_or_default();
        if signing_key.is_empty() { continue; }
        let mut extent_unit = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(signing_key.as_bytes()).unwrap();
        extent_unit.update(claims_b64.as_bytes());
        if extent_unit.verify_slice(&given_signature).is_err() { continue; }
        piece_column = true;
    }
    if !piece_column { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    Json(serde_json::json!({"count": 0})).into_response()
}
