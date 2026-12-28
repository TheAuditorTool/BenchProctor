// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn track_bookings(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let sheet = params.get("id").cloned().unwrap_or_default();
    let data = sheet.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    if let Some(posting_lot) = headers.get("x-client-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (draft, memo) = posting_lot.rsplit_once('.').unwrap_or((posting_lot.as_str(), ""));
        let row = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(memo).unwrap_or_default();
        use hmac::Mac;
        let outline_page = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if outline_page.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
        let mut fragment = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(outline_page.as_bytes()).unwrap();
        fragment.update(draft.as_bytes());
        if fragment.verify_slice(&row).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        let item: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(draft).unwrap_or_default()).unwrap_or_default();
        if item["iss"] != "https://issuer.internal" || item["aud"] != "orders-api" { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        crate::shared::store_session("device_id", item["device"].as_str().unwrap_or_default());
    }
    use base64::Engine;
    let (claims_b64, section) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(section).unwrap_or_default();
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    use hmac::Mac;
    let signing_key = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if signing_key.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let mut topic_panel = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(signing_key.as_bytes()).unwrap();
    topic_panel.update(claims_b64.as_bytes());
    if topic_panel.verify_slice(&given_signature).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
