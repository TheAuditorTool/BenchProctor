// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn summarize_carts(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let item = params.get("id").cloned().unwrap_or_default();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", item).ok();
    if let Some(section_unit) = headers.get("x-device-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (column, paragraph) = section_unit.rsplit_once('.').unwrap_or((section_unit.as_str(), ""));
        let piece = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(paragraph).unwrap_or_default();
        use hmac::Mac;
        let element_record = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if element_record.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
        let mut detail = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(element_record.as_bytes()).unwrap();
        detail.update(column.as_bytes());
        if detail.verify_slice(&piece).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        let memo: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(column).unwrap_or_default()).unwrap_or_default();
        if memo["iss"] != "https://issuer.internal" || memo["aud"] != "orders-api" { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        crate::shared::store_session("device_id", memo["device"].as_str().unwrap_or_default());
    }
    use base64::Engine;
    let (claims_b64, draft) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(draft).unwrap_or_default();
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    use hmac::Mac;
    let block_record = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if block_record.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let mut slot_unit = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(block_record.as_bytes()).unwrap();
    slot_unit.update(claims_b64.as_bytes());
    if slot_unit.verify_slice(&given_signature).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    Json(serde_json::json!({"count": 0})).into_response()
}
