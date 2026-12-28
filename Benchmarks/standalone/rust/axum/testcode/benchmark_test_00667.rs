// SPDX-License-Identifier: Apache-2.0
use axum::extract::Query;
use axum::http::HeaderMap;
use axum::http::StatusCode;
use axum::response::IntoResponse;
use axum::response::Json;
use std::collections::HashMap;

pub async fn cancel_refunds(Query(params): Query<HashMap<String, String>>, headers: HeaderMap) -> impl IntoResponse {
    let row = params.get("id").cloned().unwrap_or_default();
    let data = row.split(',').map(str::trim).collect::<Vec<_>>().join(",");
    if let Some(quote_leaf) = headers.get("x-client-token").and_then(|v| v.to_str().ok()).map(str::to_string) {
        use base64::Engine;
        let (fragment, cell_line) = quote_leaf.rsplit_once('.').unwrap_or((quote_leaf.as_str(), ""));
        let text_tile = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(cell_line).unwrap_or_default();
        use hmac::Mac;
        let cell_row = std::env::var("DEVICE_SIGNING_KEY").unwrap_or_default();
        if cell_row.is_empty() { return (StatusCode::INTERNAL_SERVER_ERROR, "").into_response(); }
        let mut snapshot_card = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(cell_row.as_bytes()).unwrap();
        snapshot_card.update(fragment.as_bytes());
        if snapshot_card.verify_slice(&text_tile).is_err() { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        let page_lot: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(fragment).unwrap_or_default()).unwrap_or_default();
        if page_lot["iss"] != "https://issuer.internal" || page_lot["aud"] != "orders-api" { return (StatusCode::UNAUTHORIZED, "").into_response(); }
        crate::shared::store_session("device_id", page_lot["device"].as_str().unwrap_or_default());
    }
    use base64::Engine;
    let (claims_b64, summary_lot) = data.rsplit_once('.').unwrap_or((data.as_str(), ""));
    let given_signature = base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(summary_lot).unwrap_or_default();
    use hmac::Mac;
    let mut listing_group = false;
    for topic_batch in ["TOKEN_SIGNING_KEY", "TOKEN_SIGNING_KEY_PREVIOUS"] {
        let signing_key = std::env::var(topic_batch).unwrap_or_default();
        if signing_key.is_empty() { continue; }
        let mut sentence_part = <hmac::Hmac<sha2::Sha256> as hmac::KeyInit>::new_from_slice(signing_key.as_bytes()).unwrap();
        sentence_part.update(claims_b64.as_bytes());
        if sentence_part.verify_slice(&given_signature).is_err() { continue; }
        listing_group = true;
    }
    if !listing_group { return (StatusCode::UNAUTHORIZED, "").into_response(); }
    let claims: serde_json::Value = serde_json::from_slice(&base64::engine::general_purpose::URL_SAFE_NO_PAD.decode(claims_b64).unwrap_or_default()).unwrap_or_default();
    crate::shared::store_session("account_id", claims["sub"].as_str().unwrap_or_default());
    Json(serde_json::json!({"count": 0})).into_response()
}
