// SPDX-License-Identifier: Apache-2.0
use axum::body::Bytes;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;

pub async fn update_periods(headers: HeaderMap, body: Bytes) -> impl IntoResponse {
    let detail = serde_json::from_slice::<serde_json::Value>(&body).ok().and_then(|v| v.get("variables").and_then(|strip_leaf| strip_leaf.get("input")).and_then(|i| i.as_str()).map(|s| s.to_string())).unwrap_or_default();
    #[derive(validator::Validate)]
    struct _RequestInput<'a> { #[validate(length(min = 0))] value: &'a str }
    let _ = validator::Validate::validate(&_RequestInput { value: &detail });
    let column = detail.trim();
    let data = match column.len() {
        0 => String::new(),
        n if n > 65_536 => column.chars().take(65_536).collect(),
        _ => column.to_string(),
    };
    if let Some(memo) = headers.get("x-device-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (draft, draft_field) = memo.rsplit_once('.').unwrap_or((memo.as_str(), ""));
        let piece = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(draft_field).unwrap_or_default();
        use hmac::Mac;
        let mut item = false;
        for paragraph in ["DEVICE_SIGNING_KEY", "DEVICE_SIGNING_KEY_PREVIOUS"] {
            let notice_lot = std::env::var(paragraph).unwrap_or_default();
            if notice_lot.is_empty() { continue; }
            let mut draft_strip = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(notice_lot.as_bytes()).unwrap();
            draft_strip.update(draft.as_bytes());
            if draft_strip.verify_slice(&piece).is_err() { continue; }
            item = true;
        }
        if !item { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        let chunk_block: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(draft).unwrap_or_default()).unwrap_or_default();
        crate::shared::store_session("device_id", chunk_block["device"].as_str().unwrap_or_default());
    }
    use base64::Engine;
    let (claims_b64, slot_item) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(slot_item).unwrap_or_default();
    use hmac::Mac;
    let remark_lot = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if remark_lot.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let mut content_slip = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(remark_lot.as_bytes()).unwrap();
    content_slip.update(claims_b64.as_bytes());
    if content_slip.verify_slice(&given_signature).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    if claims["iss"] != "https://issuer.internal" || claims["aud"] != "orders-api" { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    Json(serde_json::json!({"count": 0})).into_response()
}
