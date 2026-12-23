// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn reschedule_dispatches(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    let column = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|snapshot_card| snapshot_card.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &column });
    let item = column.trim();
    let data = match item.len() {
        0 => String::new(),
        n if n > 65_536 => item.chars().take(65_536).collect(),
        _ => item.to_string(),
    };
    if let Some(draft) = headers.get("x-device-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (piece, memo_card) = draft.rsplit_once('.').unwrap_or((draft.as_str(), ""));
        let paragraph = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(memo_card).unwrap_or_default();
        use hmac::Mac;
        let mut memo = false;
        for detail in ["DEVICE_SIGNING_KEY", "DEVICE_SIGNING_KEY_PREVIOUS"] {
            let item_leaf = std::env::var(detail).unwrap_or_default();
            if item_leaf.is_empty() { continue; }
            let mut entry_row = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(item_leaf.as_bytes()).unwrap();
            entry_row.update(piece.as_bytes());
            if entry_row.verify_slice(&paragraph).is_err() { continue; }
            memo = true;
        }
        if !memo { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        let card_tile: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(piece).unwrap_or_default()).unwrap_or_default();
        crate::shared::store_session("device_id", card_tile["device"].as_str().unwrap_or_default());
    }
    use base64::Engine;
    let (claims_b64, field_entry) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(field_entry).unwrap_or_default();
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    use hmac::Mac;
    let record_batch = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if record_batch.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let mut text_stack = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(record_batch.as_bytes()).unwrap();
    text_stack.update(claims_b64.as_bytes());
    if text_stack.verify_slice(&given_signature).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
