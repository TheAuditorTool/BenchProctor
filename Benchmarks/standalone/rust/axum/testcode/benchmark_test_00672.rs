// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn summarize_parcels(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let column = params.get("id").cloned().unwrap_or_default();
    use std::fmt::Write;
    let mut data = String::new();
    write!(&mut data, "{}", column).ok();
    if let Some(paragraph_page) = headers.get("x-device-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (piece, paragraph) = paragraph_page.rsplit_once('.').unwrap_or((paragraph_page.as_str(), ""));
        let draft = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(paragraph).unwrap_or_default();
        use hmac::Mac;
        let fragment_part = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if fragment_part.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
        let mut item = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(fragment_part.as_bytes()).unwrap();
        item.update(piece.as_bytes());
        if item.verify_slice(&draft).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        let detail: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(piece).unwrap_or_default()).unwrap_or_default();
        if detail["iss"] != "https://issuer.internal" || detail["aud"] != "orders-api" { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        crate::shared::store_session("device_id", detail["device"].as_str().unwrap_or_default());
    }
    use base64::Engine;
    let (claims_b64, memo) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(memo).unwrap_or_default();
    use hmac::Mac;
    let quote_sheet = std::env::var("TOKEN_SIGNING_KEY").unwrap_or_default();
    if quote_sheet.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
    let mut paragraph_line = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(quote_sheet.as_bytes()).unwrap();
    paragraph_line.update(claims_b64.as_bytes());
    if paragraph_line.verify_slice(&given_signature).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    if claims["iss"] != "https://issuer.internal" || claims["aud"] != "orders-api" { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    Json(serde_json::json!({"count": 0})).into_response()
}
